import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { WorkspaceContext } from './workspaceStore';
import {
  SEED_TEAMS,
  SEED_USERS,
  initialsOf,
  permissionsForAccess,
  teamMemberIds,
  toneFor,
} from '../data/workspace';
import { apiRequest } from '../services/http';
import { getJobTitleOptions } from '../services/meta';
import { registerMockAccount } from '../services/mockAccounts';
import { generateTemporaryPassword } from '../utils/credentials';

/* The workspace is backed by the Express API. The single-file demo build
   (dev bypass) keeps its fixtures so it can still run without a server. */

const ACCESS_BY_ROLE = {
  ADMIN: 'admin',
  TEAM_LEADER: 'team_leader',
  ACCOUNT_MANAGER: 'account_manager',
  EMPLOYEE: 'employee',
};

const ROLE_BY_ACCESS = {
  admin: 'ADMIN',
  team_leader: 'TEAM_LEADER',
  account_manager: 'ACCOUNT_MANAGER',
  employee: 'EMPLOYEE',
};

const STORAGE_KEYS = {
  users: 'orvia_workspace_users_v2',
  teams: 'orvia_workspace_teams_v2',
};

function isLocalDemo() {
  return import.meta.env.DEV && import.meta.env.VITE_DEV_BYPASS_LOGIN === 'true';
}

function readStore(key, fallback) {
  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeStore(key, value) {
  if (typeof window === 'undefined') return;

  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The in-memory workspace still works when storage is unavailable.
  }
}

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function unwrap(body) {
  return body?.data ?? body;
}

export function mapApiUser(user) {
  if (!user) return null;

  const roleName = user.role?.name ?? 'EMPLOYEE';
  const systemAccess = ACCESS_BY_ROLE[roleName] ?? 'employee';
  const membership = Array.isArray(user.memberships) ? user.memberships[0] : null;
  const teamLeadTeam = Array.isArray(user.teamsLed) ? user.teamsLed[0] : null;

  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone ?? '',
    jobTitle: user.jobTitle?.name ?? '',
    jobTitleId: user.jobTitle?.id ?? null,
    systemAccess,
    backendRole: roleName,
    permissions: permissionsForAccess(systemAccess),
    active: user.isActive !== false,
    teamId: membership?.teamId ?? teamLeadTeam?.id ?? null,
    teamName: membership?.team?.name ?? teamLeadTeam?.name ?? '',
    createdAt: user.createdAt ? String(user.createdAt).slice(0, 10) : '',
    lastLoginAt: user.lastLoginAt ?? null,
    initials: initialsOf(user.fullName),
    tone: toneFor(user.fullName),
  };
}

export function mapApiTeam(team) {
  if (!team) return null;

  const memberIds = Array.isArray(team.memberships)
    ? team.memberships
        .map((membership) => membership.user?.id ?? membership.userId ?? null)
        .filter((id) => id != null)
    : [];

  return {
    id: team.id,
    name: team.name,
    description: team.description ?? '',
    status: team.isActive === false ? 'inactive' : 'active',
    brandIds: [],
    memberIds,
    teamLeadId: team.teamLeadId ?? null,
    teamLead: team.teamLead ?? null,
    createdAt: team.createdAt ? String(team.createdAt).slice(0, 10) : '',
  };
}

function applyBrandLinks(teams, brandLinks) {
  return teams.map((team) => ({
    ...team,
    brandIds: brandLinks.filter((brand) => brand.teamId === team.id).map((brand) => brand.id),
  }));
}

export function WorkspaceProvider({ children }) {
  const demo = isLocalDemo();

  const [users, setUsers] = useState(() => {
    const raw = readStore(STORAGE_KEYS.users, SEED_USERS);
    return raw.map((u) => {
      if (
        u.fullName === 'Elena Vance' ||
        u.email?.toLowerCase().includes('elena') ||
        u.email?.toLowerCase() === 'am@orvia.com'
      ) {
        return {
          ...u,
          jobTitle: 'Lead Account Manager',
          systemAccess: 'account_manager',
          permissions: permissionsForAccess('account_manager'),
        };
      }
      return u;
    });
  });
  const [teams, setTeams] = useState(() =>
    readStore(STORAGE_KEYS.teams, SEED_TEAMS),
  );
  const [brandLinks, setBrandLinks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    writeStore(STORAGE_KEYS.users, users);
  }, [users]);

  useEffect(() => {
    writeStore(STORAGE_KEYS.teams, teams);
  }, [teams]);

  const refresh = useCallback(async () => {
    try {
      const [usersBody, teamsBody, brandsBody] = await Promise.all([
        apiRequest('/users'),
        apiRequest('/teams'),
        apiRequest('/brands'),
      ]);

      const userData = unwrap(usersBody);
      const teamData = unwrap(teamsBody);
      const brandData = unwrap(brandsBody);

      const nextUsers = (Array.isArray(userData?.users) ? userData.users : []).map(mapApiUser);

      const nextLinks = (Array.isArray(brandData?.brands) ? brandData.brands : []).map((brand) => ({
        id: brand.id,
        name: brand.name,
        industry: brand.industry ?? '',
        teamId: brand.teamId ?? null,
        accountManagerId: brand.accountManagerId ?? null,
      }));

      const apiTeams = (Array.isArray(teamData) ? teamData : []).map(mapApiTeam);
      const nextTeams = applyBrandLinks(
        apiTeams,
        nextLinks,
      );

      if (nextUsers.length > 0) {
        setUsers(nextUsers);
      }
      if (nextTeams.length > 0) {
        setTeams(nextTeams);
      }
      setBrandLinks(nextLinks);
    } catch (err) {
      // Backend not running / offline: keep seeded workspace
      console.warn('WorkspaceContext: using local offline store', err);
    }
  }, []);

  useEffect(() => {
    if (demo) return;

    let alive = true;

    setLoading(true);
    setError(null);

    refresh()
      .catch((err) => {
        if (alive) setError(err?.message ?? 'Could not load the workspace.');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });

    return () => {
      alive = false;
    };
  }, [demo, refresh]);

  const addTeam = useCallback(
    async (input) => {
      const name = String(input.name ?? '').trim();
      const description = String(input.description ?? '').trim();
      const teamLeadId = input.teamLeadId
        ? demo
          ? input.teamLeadId
          : Number(input.teamLeadId)
        : null;

      if (demo) {
        const team = {
          id: makeId('team'),
          name,
          description,
          status: 'active',
          brandIds: [],
          teamLeadId,
          memberIds: teamLeadId ? [teamLeadId] : [],
          createdAt: today(),
        };

        setTeams((prev) => [team, ...prev]);
        return team;
      }

      const body = { name, description: description || null };
      if (teamLeadId) body.teamLeadId = teamLeadId;

      const team = mapApiTeam(
        unwrap(
          await apiRequest('/teams', {
            method: 'POST',
            body,
          }),
        ),
      );

      await refresh().catch(() => {});
      return team;
    },
    [demo, refresh],
  );

  const updateTeam = useCallback(
    async (teamId, patch) => {
      const name = patch.name !== undefined ? String(patch.name).trim() : undefined;
      const description =
        patch.description !== undefined ? String(patch.description).trim() : undefined;
      const teamLeadId =
        patch.teamLeadId !== undefined
          ? patch.teamLeadId
            ? demo
              ? patch.teamLeadId
              : Number(patch.teamLeadId)
            : null
          : undefined;

      if (demo) {
        setTeams((prev) =>
          prev.map((team) => {
            if (String(team.id) !== String(teamId)) return team;

            const next = {
              ...team,
              ...(name !== undefined ? { name } : {}),
              ...(description !== undefined ? { description } : {}),
            };

            if (teamLeadId !== undefined) {
              const leadUser = teamLeadId
                ? users.find((user) => String(user.id) === String(teamLeadId))
                : null;

              next.teamLeadId = teamLeadId;
              next.teamLead = leadUser
                ? { id: leadUser.id, fullName: leadUser.fullName, email: leadUser.email }
                : null;

              if (leadUser) {
                next.memberIds = Array.from(
                  new Set([...teamMemberIds(team, users), String(teamLeadId)]),
                );
              }
            }

            return next;
          }),
        );
        return;
      }

      const body = {};
      if (name !== undefined) body.name = name;
      if (description !== undefined) body.description = description || null;
      if (teamLeadId !== undefined) body.teamLeadId = teamLeadId;

      const updated = unwrap(
        await apiRequest(`/teams/${encodeURIComponent(teamId)}`, {
          method: 'PATCH',
          body,
        }),
      );

      await refresh().catch(() => {});
      return updated;
    },
    [demo, refresh, users],
  );

  const deleteTeam = useCallback(
    async (teamId) => {
      if (!demo) {
        await apiRequest(`/teams/${encodeURIComponent(teamId)}`, { method: 'DELETE' });
      }

      setTeams((prev) => prev.filter((team) => team.id !== teamId));
      setUsers((prev) =>
        prev.map((user) => (user.teamId === teamId ? { ...user, teamId: null } : user)),
      );
    },
    [demo],
  );

  const setTeamBrands = useCallback(
    async (teamId, brandIds) => {
      const nextIds = Array.from(new Set(brandIds ?? []));
      const numericTeamId = Number(teamId);

      if (demo) {
        setTeams((prev) =>
          prev.map((team) => (team.id === teamId ? { ...team, brandIds: nextIds } : team)),
        );
        return;
      }

      const assigned = brandLinks.filter(
        (brand) => brand.teamId === numericTeamId && !nextIds.includes(brand.id),
      );

      const added = nextIds.filter(
        (brandId) => brandLinks.find((brand) => brand.id === brandId)?.teamId !== numericTeamId,
      );

      await Promise.all([
        ...assigned.map((brand) =>
          apiRequest(`/brands/${brand.id}`, { method: 'PATCH', body: { teamId: null } }),
        ),
        ...added.map((brandId) =>
          apiRequest(`/brands/${brandId}`, {
            method: 'PATCH',
            body: { teamId: numericTeamId },
          }),
        ),
      ]);

      setBrandLinks((prev) =>
        prev.map((brand) => {
          if (nextIds.includes(brand.id)) return { ...brand, teamId: numericTeamId };
          if (brand.teamId === numericTeamId) return { ...brand, teamId: null };
          return brand;
        }),
      );

      setTeams((prev) =>
        prev.map((team) => (team.id === teamId ? { ...team, brandIds: nextIds } : team)),
      );
    },
    [brandLinks, demo],
  );

  const removeTeamMember = useCallback(
    async (teamId, userId) => {
      if (!demo) {
        await apiRequest(
          `/teams/${encodeURIComponent(teamId)}/members/${encodeURIComponent(userId)}`,
          { method: 'DELETE' },
        );
      }

      setTeams((prev) =>
        prev.map((team) =>
          String(team.id) === String(teamId)
            ? {
                ...team,
                memberIds: teamMemberIds(team, users).filter(
                  (id) => id !== String(userId),
                ),
                teamLeadId: String(team.teamLeadId) === String(userId) ? null : team.teamLeadId,
                teamLead: String(team.teamLead?.id) === String(userId) ? null : team.teamLead,
              }
            : team,
        ),
      );
      setUsers((prev) =>
        prev.map((user) => {
          if (String(user.id) !== String(userId)) return user;
          const currentTeams = Array.isArray(user.teamIds)
            ? user.teamIds
            : user.teamId
              ? [user.teamId]
              : [];
          const nextTeams = currentTeams.filter((id) => String(id) !== String(teamId));
          return {
            ...user,
            teamId: nextTeams[0] || null,
            teamIds: nextTeams,
          };
        }),
      );

      if (!demo) {
        await refresh().catch(() => {});
      }
    },
    [demo, refresh, users],
  );

  const addTeamMember = useCallback(
    async (teamId, userId) => {
      if (!demo) {
        await apiRequest(`/teams/${encodeURIComponent(teamId)}/members`, {
          method: 'POST',
          body: { userId: Number(userId) },
        });
      }

      setTeams((prev) =>
        prev.map((team) => {
          if (String(team.id) !== String(teamId)) return team;
          const base = team.memberIds || teamMemberIds(team, users);
          return { ...team, memberIds: Array.from(new Set([...base, String(userId)])) };
        }),
      );
      setUsers((prev) =>
        prev.map((user) => {
          if (String(user.id) !== String(userId)) return user;
          const currentTeams = Array.isArray(user.teamIds)
            ? user.teamIds
            : user.teamId
              ? [user.teamId]
              : [];
          const nextTeams = Array.from(new Set([...currentTeams, String(teamId)]));
          return {
            ...user,
            teamId: nextTeams[0] || teamId,
            teamIds: nextTeams,
          };
        }),
      );

      if (!demo) {
        await refresh().catch(() => {});
      }
    },
    [demo, refresh, users],
  );

  const setTeamLead = useCallback(
    async (teamId, userId) => {
      const nextLeadId = userId == null || userId === '' ? null : demo ? userId : Number(userId);

      if (!demo) {
        await apiRequest(`/teams/${encodeURIComponent(teamId)}`, {
          method: 'PATCH',
          body: { teamLeadId: nextLeadId },
        });
      }

      setTeams((prev) =>
        prev.map((team) => {
          if (String(team.id) !== String(teamId)) return team;

          const leadUser = users.find((user) => String(user.id) === String(nextLeadId));
          const memberIds =
            nextLeadId != null && !(team.memberIds ?? []).some((id) => String(id) === String(nextLeadId))
              ? [...(team.memberIds ?? []), nextLeadId]
              : team.memberIds;

          return {
            ...team,
            teamLeadId: nextLeadId,
            memberIds,
            teamLead: leadUser
              ? { id: leadUser.id, fullName: leadUser.fullName, email: leadUser.email }
              : null,
          };
        }),
      );
    },
    [demo, users],
  );

  const createMember = useCallback(
    async (input) => {
      const fullName = String(input.fullName ?? '').trim();
      const systemAccess = input.systemAccess ?? 'employee';
      const roleName = input.roleName || ROLE_BY_ACCESS[systemAccess] || 'EMPLOYEE';
      const email = String(input.email ?? '').trim().toLowerCase();
      const phone = input.phone ? String(input.phone).trim() : null;
      const teamId = input.teamId ? Number(input.teamId) : null;
      const password = String(input.password || '').trim() || generateTemporaryPassword();

      if (demo) {
        const member = {
          id: makeId('user'),
          fullName,
          email,
          phone: phone || '',
          jobTitle: roleName === 'ADMIN' ? '' : String(input.customJobTitle || input.jobTitle || '').trim(),
          systemAccess,
          permissions: permissionsForAccess(systemAccess, input.permissions ?? []),
          active: true,
          teamId,
          createdAt: today(),
          initials: initialsOf(fullName),
          tone: toneFor(fullName),
        };

        setUsers((prev) => [member, ...prev]);

        registerMockAccount({
          email,
          password,
          fullName,
          role: roleName,
        });

        return { ...member, isDemo: true, canLogin: true, tempPassword: password };
      }

      const body = {
        fullName,
        email,
        phone,
        password,
        roleName,
      };

      if (roleName !== 'ADMIN') {
        if (input.customJobTitle?.trim()) {
          body.customJobTitle = input.customJobTitle.trim();
        } else if (input.jobTitleId != null) {
          body.jobTitleId = Number(input.jobTitleId);
        } else if (input.jobTitle?.trim()) {
          const jobTitles = await getJobTitleOptions().catch(() => []);
          const match = jobTitles.find(
            (item) => item.name.toLowerCase() === input.jobTitle.trim().toLowerCase(),
          );
          if (match) {
            body.jobTitleId = match.id;
          } else {
            body.customJobTitle = input.jobTitle.trim();
          }
        }
      }

      if (teamId) {
        body.teamId = teamId;
      }

      const created = mapApiUser(
        unwrap(
          await apiRequest('/users', {
            method: 'POST',
            body,
          }),
        ),
      );

      await refresh().catch(() => {});

      return { ...created, tempPassword: password, isDemo: false };
    },
    [demo, refresh],
  );

  const updateUser = useCallback(
    async (userId, patch) => {
      if (demo) {
        setUsers((prev) =>
          prev.map((user) => {
            if (user.id !== userId) return user;

            const systemAccess = patch.systemAccess ?? user.systemAccess;
            const permissions = permissionsForAccess(
              systemAccess,
              patch.permissions ?? user.permissions,
            );

            return {
              ...user,
              ...patch,
              systemAccess,
              permissions,
              fullName: String(patch.fullName ?? user.fullName).trim(),
              jobTitle:
                systemAccess === 'admin'
                  ? ''
                  : String(patch.customJobTitle || (patch.jobTitle ?? user.jobTitle)).trim(),
            };
          }),
        );
        return;
      }

      const current = users.find((user) => user.id === userId) ?? null;
      const body = {};

      if (patch.fullName !== undefined) body.fullName = String(patch.fullName).trim();
      if (patch.email !== undefined) body.email = String(patch.email).trim().toLowerCase();
      if (patch.phone !== undefined) body.phone = String(patch.phone).trim() || null;

      let effectiveAccess = current?.systemAccess;
      if (patch.systemAccess) {
        effectiveAccess = patch.systemAccess;
        body.roleName = ROLE_BY_ACCESS[patch.systemAccess] || patch.systemAccess;
      } else if (patch.roleName) {
        body.roleName = patch.roleName;
        effectiveAccess = ACCESS_BY_ROLE[patch.roleName];
      }

      if (effectiveAccess === 'admin') {
        body.jobTitleId = null;
      } else if (patch.customJobTitle?.trim()) {
        body.customJobTitle = patch.customJobTitle.trim();
      } else if (patch.jobTitleId !== undefined) {
        body.jobTitleId = patch.jobTitleId != null ? Number(patch.jobTitleId) : null;
      } else if (patch.jobTitle !== undefined) {
        const jobTitles = await getJobTitleOptions().catch(() => []);
        const match = jobTitles.find(
          (item) => item.name.toLowerCase() === String(patch.jobTitle).trim().toLowerCase(),
        );
        if (match) {
          body.jobTitleId = match.id;
        } else if (patch.jobTitle?.trim()) {
          body.customJobTitle = String(patch.jobTitle).trim();
        }
      }

      if (patch.teamId !== undefined) {
        body.teamId = patch.teamId ? Number(patch.teamId) : null;
      }

      if (patch.active === false && current?.active !== false) {
        await apiRequest(`/users/${encodeURIComponent(userId)}/deactivate`, { method: 'POST' });
      } else if (patch.active === true && current?.active === false) {
        await apiRequest(`/users/${encodeURIComponent(userId)}/reactivate`, { method: 'POST' });
      }

      if (Object.keys(body).length) {
        await apiRequest(`/users/${encodeURIComponent(userId)}`, { method: 'PATCH', body });
      }

      await refresh();
    },
    [demo, refresh, users],
  );

  const deleteUser = useCallback(
    async (userId) => {
      if (!demo) {
        await apiRequest(`/users/${encodeURIComponent(userId)}`, { method: 'DELETE' });
      }

      setUsers((prev) => prev.filter((user) => user.id !== userId));
    },
    [demo],
  );

  const getTeamByName = useCallback(
    (name) => teams.find((team) => team.name === name) ?? null,
    [teams],
  );

  const value = useMemo(
    () => ({
      users,
      teams,
      loading,
      error,
      refresh,
      addTeam,
      updateTeam,
      deleteTeam,
      setTeamBrands,
      removeTeamMember,
      addTeamMember,
      setTeamLead,
      createMember,
      addUser: createMember,
      updateUser,
      deleteUser,
      getTeamByName,
    }),
    [
      users,
      teams,
      loading,
      error,
      refresh,
      addTeam,
      updateTeam,
      deleteTeam,
      setTeamBrands,
      removeTeamMember,
      addTeamMember,
      setTeamLead,
      createMember,
      updateUser,
      deleteUser,
      getTeamByName,
    ],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}
