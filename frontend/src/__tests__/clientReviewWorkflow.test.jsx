import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, waitFor, cleanup } from '@testing-library/react';
import React from 'react';
import App from '../App.jsx';

describe('Client Review & Change Request Workflow (Client <-> Account Manager <-> Team)', () => {
  const apiCalls = [];
  let currentUser = null;
  let dbTeams = [];
  let dbBrands = [];
  let dbAccounts = [];
  let dbPlans = [];
  let dbItems = [];
  let dbTasks = [];
  let dbChangeReqs = [];
  let nextId = 500;

  const userSaraAM = { id: 20, fullName: 'Sara', email: 'sara@orvia.test', isActive: true, role: { id: 2, name: 'ACCOUNT_MANAGER' } };
  const userMostafaEmp = { id: 60, fullName: 'Mostafa', email: 'mostafa@orvia.test', isActive: true, role: { id: 5, name: 'EMPLOYEE' }, jobTitle: { id: 7, name: 'Graphic Designer' } };
  const userClientNour = { id: 70, fullName: 'Nour Client', email: 'nour@branda.test', isActive: true, role: { id: 6, name: 'CLIENT' } };

  beforeEach(() => {
    cleanup();
    apiCalls.length = 0;
    nextId = 500;
    sessionStorage.clear();
    localStorage.clear();
    document.body.innerHTML = '';
    const oldScript = document.getElementById('orvia-agency-script');
    if (oldScript) oldScript.remove();

    dbTeams = [
      {
        id: 1,
        name: 'Team A',
        memberships: [{ user: userSaraAM }, { user: userMostafaEmp }],
      },
    ];

    dbBrands = [
      {
        id: 1,
        name: 'Brand A',
        industry: 'Fashion',
        status: 'active',
        teamId: 1,
        team: { id: 1, name: 'Team A' },
        accountManagerId: 20,
        accountManager: userSaraAM,
        clientId: 70,
        client: userClientNour,
      },
    ];

    dbAccounts = [
      { id: 501, brandId: 1, platform: 'INSTAGRAM', accountName: '@branda.ig', isActive: true, brand: { id: 1, name: 'Brand A' } },
    ];

    dbPlans = [
      { id: 701, brandId: 1, platformAccountId: 501, title: 'Nov 2026 Plan', year: 2026, month: 11, status: 'APPROVED', brand: { id: 1, name: 'Brand A' }, platformAccount: dbAccounts[0] },
    ];

    dbItems = [
      {
        id: 901,
        contentPlanId: 701,
        campaignId: null,
        title: 'Hero Launch Post',
        type: 'POST',
        scheduledDate: '2026-11-20T00:00:00.000Z',
        caption: 'Launch caption',
        materialUrl: 'https://www.figma.com/file/hero-v1',
        notes: 'Initial hero design',
        clientReviewStatus: 'NOT_READY',
        clientApprovedAt: null,
      },
    ];

    dbTasks = [
      {
        id: 101,
        contentItemId: 901,
        type: 'CONTENT_CREATION',
        title: 'Create: Hero Launch Post',
        status: 'SUBMITTED',
        priority: 'HIGH',
        assignedTo: 60,
        assignee: userMostafaEmp,
        createdBy: 20,
        creator: userSaraAM,
        plannedDeadline: '2026-11-18T00:00:00.000Z',
        effectiveDeadline: '2026-11-18T00:00:00.000Z',
        submissionUrl: 'https://www.figma.com/file/hero-v1',
        submissionNotes: 'Ready for review',
        contentItem: {
          id: 901,
          title: 'Hero Launch Post',
          contentPlan: { id: 701, title: 'Nov 2026 Plan', brand: { id: 1, name: 'Brand A' }, platformAccount: dbAccounts[0] },
        },
      },
      {
        id: 103,
        contentItemId: 901,
        type: 'REVIEW',
        title: 'Review: Hero Launch Post',
        status: 'IN_REVIEW',
        priority: 'HIGH',
        assignedTo: 20,
        assignee: userSaraAM,
        createdBy: 20,
        creator: userSaraAM,
        dependsOnTaskId: 101,
        plannedDeadline: '2026-11-19T00:00:00.000Z',
        effectiveDeadline: '2026-11-19T00:00:00.000Z',
        submissionUrl: null,
        submissionNotes: null,
        contentItem: {
          id: 901,
          title: 'Hero Launch Post',
          contentPlan: { id: 701, title: 'Nov 2026 Plan', brand: { id: 1, name: 'Brand A' }, platformAccount: dbAccounts[0] },
        },
      },
    ];

    dbChangeReqs = [];

    global.fetch = vi.fn(async (url, opts = {}) => {
      const path = String(url).replace(/^\/api\/v1/, '');
      const method = (opts.method || 'GET').toUpperCase();
      const body = opts.body instanceof FormData ? opts.body : (opts.body ? JSON.parse(opts.body) : null);
      apiCalls.push({ method, path, body });

      if (path === '/auth/login' && method === 'POST') {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: { accessToken: 'tok', refreshToken: 'ref', user: currentUser },
          }),
        };
      }
      if (path === '/auth/me') return { ok: true, status: 200, json: async () => ({ success: true, data: currentUser }) };
      if (path === '/users') return { ok: true, status: 200, json: async () => ({ success: true, data: { users: [userSaraAM, userMostafaEmp, userClientNour] } }) };
      if (path === '/teams') return { ok: true, status: 200, json: async () => ({ success: true, data: { teams: dbTeams, total: dbTeams.length } }) };
      if (path === '/brands') return { ok: true, status: 200, json: async () => ({ success: true, data: { brands: dbBrands, total: dbBrands.length } }) };
      if (path.startsWith('/platform-accounts')) return { ok: true, status: 200, json: async () => ({ success: true, data: { accounts: dbAccounts, total: dbAccounts.length } }) };
      if (path.startsWith('/content-plans')) return { ok: true, status: 200, json: async () => ({ success: true, data: { plans: dbPlans, total: dbPlans.length } }) };
      if (path.startsWith('/content-items') && method === 'GET') {
        if (/^\/content-items\/\d+\/revisions/.test(path)) return { ok: true, status: 200, json: async () => ({ success: true, data: { revisions: [] } }) };
        if (/^\/content-items\/\d+\/publishing/.test(path)) return { ok: true, status: 200, json: async () => ({ success: true, data: { publishing: { publishStatus: 'NOT_PUBLISHED' } } }) };
        return { ok: true, status: 200, json: async () => ({ success: true, data: { items: dbItems.map((x) => ({ ...x })), total: dbItems.length } }) };
      }
      if (path === '/tasks' && method === 'GET') {
        if (currentUser?.role?.name === 'CLIENT') {
          return { ok: false, status: 403, json: async () => ({ success: false, message: 'Clients are not allowed to access internal tasks' }) };
        }
        return { ok: true, status: 200, json: async () => ({ success: true, data: { tasks: dbTasks.map((t) => ({ ...t })), total: dbTasks.length } }) };
      }
      if (path === '/client-change-requests' && method === 'GET') {
        return { ok: true, status: 200, json: async () => ({ success: true, data: { changeRequests: dbChangeReqs.map((c) => ({ ...c })) } }) };
      }
      if (/^\/tasks\/\d+\/review$/.test(path) && method === 'PATCH') {
        const taskId = Number(path.split('/')[2]);
        const reviewTask = dbTasks.find((t) => Number(t.id) === taskId);
        const creationTask = dbTasks.find((t) => Number(t.id) === Number(reviewTask?.dependsOnTaskId));
        const isApproved = body?.decision === 'COMPLETED';
        if (creationTask) creationTask.status = body.decision;
        if (reviewTask) reviewTask.status = body.decision;
        const item = dbItems.find((i) => Number(i.id) === Number(creationTask?.contentItemId));
        if (item && isApproved) item.clientReviewStatus = 'PENDING_CLIENT_REVIEW';
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: { creationTask: { ...creationTask }, reviewTask: { ...reviewTask }, contentItem: { ...item } },
          }),
        };
      }
      if (/^\/content-items\/\d+\/client-review$/.test(path) && method === 'POST') {
        if (currentUser?.role?.name !== 'CLIENT') {
          return { ok: false, status: 403, json: async () => ({ success: false, message: 'Only clients can submit a client review' }) };
        }
        const itemId = Number(path.split('/')[2]);
        const item = dbItems.find((i) => Number(i.id) === itemId);
        if (body?.decision === 'APPROVE') {
          item.clientReviewStatus = 'APPROVED';
          item.clientApprovedAt = '2026-11-29T10:00:00.000Z';
          return { ok: true, status: 200, json: async () => ({ success: true, data: { contentItem: { ...item } } }) };
        }
        item.clientReviewStatus = 'CHANGES_REQUESTED';
        const cr = {
          id: ++nextId,
          contentItemId: item.id,
          brandId: 1,
          clientId: currentUser.id,
          accountManagerId: 20,
          status: 'PENDING',
          clientNotes: body.notes,
          accountManagerNotes: null,
          createdAt: '2026-11-29T09:58:00.000Z',
          contentItem: { id: item.id, title: item.title },
          brand: { id: 1, name: 'Brand A' },
        };
        dbChangeReqs.unshift(cr);
        return { ok: true, status: 201, json: async () => ({ success: true, data: { contentItem: { ...item }, changeRequest: cr } }) };
      }
      if (/^\/client-change-requests\/\d+\/forward$/.test(path) && method === 'PATCH') {
        const crId = Number(path.split('/')[2]);
        const cr = dbChangeReqs.find((c) => Number(c.id) === crId);
        const item = dbItems.find((i) => Number(i.id) === Number(cr.contentItemId));
        cr.status = 'ACCEPTED';
        cr.accountManagerNotes = body?.notes || null;
        item.clientReviewStatus = 'IN_MODIFICATION';
        const modTask = {
          id: ++nextId,
          contentItemId: item.id,
          type: 'CONTENT_MODIFICATION',
          title: `Modify: ${item.title}`,
          description: `Client Change Request:\n${cr.clientNotes}${body?.notes ? `\n\nAccount Manager Instructions:\n${body.notes}` : ''}`,
          status: 'TODO',
          priority: body?.priority || 'HIGH',
          assignedTo: body?.assignedTo || 60,
          assignee: userMostafaEmp,
          createdBy: 20,
          creator: userSaraAM,
          plannedDeadline: body?.plannedDeadline || '2026-12-02T00:00:00.000Z',
          effectiveDeadline: body?.plannedDeadline || '2026-12-02T00:00:00.000Z',
          submissionUrl: null,
          submissionNotes: null,
          contentItem: { id: item.id, title: item.title, contentPlan: { id: 701, title: 'Nov 2026 Plan', brand: { id: 1, name: 'Brand A' }, platformAccount: dbAccounts[0] } },
        };
        const revTask = {
          id: ++nextId,
          contentItemId: item.id,
          type: 'REVIEW',
          title: `Review: ${item.title}`,
          status: 'TODO',
          priority: 'HIGH',
          assignedTo: 20,
          assignee: userSaraAM,
          createdBy: 20,
          creator: userSaraAM,
          dependsOnTaskId: modTask.id,
          plannedDeadline: body?.plannedDeadline || '2026-12-02T00:00:00.000Z',
          effectiveDeadline: body?.plannedDeadline || '2026-12-02T00:00:00.000Z',
          contentItem: modTask.contentItem,
        };
        dbTasks.unshift(revTask);
        dbTasks.unshift(modTask);
        return {
          ok: true,
          status: 200,
          json: async () => ({ success: true, data: { changeRequest: cr, modificationTask: modTask, reviewTask: revTask, contentItem: item } }),
        };
      }
      if (/^\/client-change-requests\/\d+\/resolve$/.test(path) && method === 'PATCH') {
        const crId = Number(path.split('/')[2]);
        const cr = dbChangeReqs.find((c) => Number(c.id) === crId);
        const item = dbItems.find((i) => Number(i.id) === Number(cr.contentItemId));
        cr.status = 'RESOLVED';
        cr.accountManagerNotes = body?.notes || null;
        item.clientReviewStatus = 'PENDING_CLIENT_REVIEW';
        return { ok: true, status: 200, json: async () => ({ success: true, data: { changeRequest: cr, contentItem: item } }) };
      }
      if (/^\/tasks\/\d+\/attach$/.test(path) && method === 'PATCH') {
        const taskId = Number(path.split('/')[2]);
        const task = dbTasks.find((t) => Number(t.id) === taskId);
        task.submissionUrl = body?.submissionUrl ?? null;
        task.submissionNotes = body?.submissionNotes ?? task.submissionNotes;
        return { ok: true, status: 200, json: async () => ({ success: true, data: { ...task } }) };
      }
      if (/^\/tasks\/\d+\/status$/.test(path) && method === 'PATCH') {
        const taskId = Number(path.split('/')[2]);
        const task = dbTasks.find((t) => Number(t.id) === taskId);
        task.status = body.status;
        if (body.status === 'SUBMITTED') {
          const rv = dbTasks.find((t) => t.type === 'REVIEW' && Number(t.dependsOnTaskId) === taskId);
          if (rv) rv.status = 'IN_REVIEW';
        }
        return { ok: true, status: 200, json: async () => ({ success: true, data: { ...task } }) };
      }
      return { ok: true, status: 200, json: async () => ({ success: true, data: [] }) };
    });
  });

  async function bootAs(userObj) {
    currentUser = userObj;
    render(React.createElement(App));
    const mountedScript = document.getElementById('orvia-agency-script');
    if (mountedScript) {
      new Function(mountedScript.textContent)();
    }
    document.querySelector('[data-f="email"]').value = userObj.email;
    document.querySelector('[data-f="password"]').value = 'Password123!';
    await window.doLogin();
  }

  it('AM internal approval sends item to Client -> Client requests changes -> AM forwards to Employee -> Employee resubmits & AM approves -> Client approves', async () => {
    // 1. AM Sara approves internal Review task 103 -> Item 901 moves to CLIENT_REVIEW
    await bootAs(userSaraAM);
    await waitFor(() => expect(window.findTaskById(103)?.status).toBe('IN_REVIEW'));
    expect(await window.approveTaskReview(103)).toBe(true);
    expect(dbItems[0].clientReviewStatus).toBe('PENDING_CLIENT_REVIEW');

    // 2. Client Nour logs in -> sees Item 901 in Review queue (and NOT internal Tasks/Teams)
    window.logout();
    await bootAs(userClientNour);
    await waitFor(() => expect(window.S.role).toBe('client'));
    expect(window.NAV.client).not.toContain('tasks');
    expect(window.NAV.client).not.toContain('teams');
    expect(window.NAV.client).not.toContain('users');

    window.go('review');
    window.view(false);
    const reviewHtml = document.getElementById('view')?.textContent || '';
    expect(reviewHtml).toContain('Hero Launch Post');
    expect(reviewHtml).toContain('Approve');
    expect(reviewHtml).toContain('Request changes');

    // Client opens item details -> sees deliverable link and Account Manager (never internal employee)
    window.openD({ t: 'item', id: 901 });
    const clientItemHtml = document.getElementById('view')?.textContent || '';
    expect(clientItemHtml).toContain('https://www.figma.com/file/hero-v1');
    expect(clientItemHtml).not.toContain('Forward to team');

    // 3. Client requests changes -> POST /content-items/901/client-review
    await window.mv(901, 'CHANGES_REQUESTED', 'Make the logo larger');
    expect(apiCalls.some((c) => c.method === 'POST' && c.path === '/content-items/901/client-review' && c.body.decision === 'REQUEST_CHANGES' && c.body.notes === 'Make the logo larger')).toBe(true);
    expect(dbItems[0].clientReviewStatus).toBe('CHANGES_REQUESTED');
    expect(dbChangeReqs.length).toBe(1);

    window.go('review');
    window.view(false);
    const clientAfterCrHtml = document.getElementById('view')?.textContent || '';
    expect(clientAfterCrHtml).toContain('Changes requested (with Account Manager)');
    expect(clientAfterCrHtml).toContain('Pending with account manager');

    // 4. Employee Mostafa cannot see client change request management
    window.logout();
    await bootAs(userMostafaEmp);
    await waitFor(() => expect(window.S.role).toBe('emp'));
    window.openD({ t: 'item', id: 901 });
    expect(document.getElementById('view')?.textContent || '').not.toContain('Forward to team');

    // 5. AM Sara sees pending Client Change Request and forwards it to Mostafa
    window.logout();
    await bootAs(userSaraAM);
    await waitFor(() => expect(window.CHANGE_REQS.length).toBe(1));
    window.go('review');
    window.view(false);
    expect(document.getElementById('view')?.textContent || '').toContain('Make the logo larger');

    const crId = window.CHANGE_REQS[0].id;
    window.forwardChangeReq(crId);
    document.getElementById('fcr-notes').value = 'Increase logo size by 20%';
    await window.confirmForwardChangeReq(crId);

    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === `/client-change-requests/${crId}/forward`)).toBe(true);
    expect(dbItems[0].clientReviewStatus).toBe('IN_MODIFICATION');
    const modTask = window.TK.find((t) => String(t.title).startsWith('Modify:'));
    const modReviewTask = window.TK.find((t) => t.kind === 'REVIEW' && Number(t.after) === Number(modTask?.id));
    expect(modTask).toBeTruthy();
    expect(modReviewTask).toBeTruthy();
    expect(modTask.assignedTo).toBe(60);

    // 6. Employee Mostafa submits updated work -> AM Sara approves -> Item returns to CLIENT_REVIEW
    window.logout();
    await bootAs(userMostafaEmp);
    await waitFor(() => expect(window.findTaskById(modTask.id)).toBeTruthy());
    window.submitTaskModal(modTask.id);
    document.getElementById('st-url').value = 'https://www.figma.com/file/hero-v2';
    document.getElementById('st-notes').value = 'Logo enlarged by 20%';
    expect(await window.confirmSubmitTask(modTask.id)).toBe(true);

    window.logout();
    await bootAs(userSaraAM);
    await waitFor(() => expect(window.findTaskById(modReviewTask.id)?.status).toBe('IN_REVIEW'));
    expect(await window.approveTaskReview(modReviewTask.id)).toBe(true);
    expect(dbItems[0].clientReviewStatus).toBe('PENDING_CLIENT_REVIEW');

    // 7. Client Nour logs in -> sees updated link and approves -> APPROVED
    window.logout();
    await bootAs(userClientNour);
    await waitFor(() => expect(window.S.role).toBe('client'));
    await window.mv(901, 'APPROVED');
    expect(apiCalls.some((c) => c.method === 'POST' && c.path === '/content-items/901/client-review' && c.body.decision === 'APPROVE')).toBe(true);
    expect(dbItems[0].clientReviewStatus).toBe('APPROVED');
  });
});
