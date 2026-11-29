import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, waitFor, cleanup } from '@testing-library/react';
import React from 'react';
import App from '../App.jsx';

describe('Content Plan Review Workflow + Direct Content Item Assignment & Team Isolation', () => {
  const apiCalls = [];
  let currentUser = null;
  let dbTeams = [];
  let dbBrands = [];
  let dbAccounts = [];
  let dbPlans = [];
  let dbItems = [];
  let dbTasks = [];

  beforeEach(() => {
    cleanup();
    apiCalls.length = 0;
    sessionStorage.clear();
    localStorage.clear();
    document.body.innerHTML = '';
    const oldScript = document.getElementById('orvia-agency-script');
    if (oldScript) oldScript.remove();

    dbTeams = [
      {
        id: 10,
        name: 'Team A (Zara Creative)',
        memberships: [
          { user: { id: 101, fullName: 'Ahmed', email: 'ahmed@orvia.test', isActive: true, role: { id: 3, name: 'CONTENT_CREATOR' } } },
          { user: { id: 102, fullName: 'Sara', email: 'sara@orvia.test', isActive: true, role: { id: 2, name: 'ACCOUNT_MANAGER' } } },
        ],
      },
      {
        id: 20,
        name: 'Team B (Pulse Studio)',
        memberships: [
          { user: { id: 201, fullName: 'Mona', email: 'mona@orvia.test', isActive: true, role: { id: 4, name: 'CREATIVE' } } },
          { user: { id: 202, fullName: 'Karim', email: 'karim@orvia.test', isActive: true, role: { id: 2, name: 'ACCOUNT_MANAGER' } } },
        ],
      },
      {
        id: 30,
        name: 'Team C (Unrelated)',
        memberships: [
          { user: { id: 301, fullName: 'Ziad', email: 'ziad@orvia.test', isActive: true, role: { id: 4, name: 'CREATIVE' } } },
        ],
      },
    ];

    dbBrands = [
      {
        id: 1,
        name: 'Brand A',
        industry: 'Fashion',
        status: 'active',
        teamId: 10,
        team: { id: 10, name: 'Team A (Zara Creative)' },
        accountManagerId: 102,
        accountManager: { id: 102, fullName: 'Sara' },
      },
      {
        id: 2,
        name: 'Brand B',
        industry: 'Tech',
        status: 'active',
        teamId: 20,
        team: { id: 20, name: 'Team B (Pulse Studio)' },
        accountManagerId: 102,
        accountManager: { id: 102, fullName: 'Sara' },
      },
    ];

    dbAccounts = [
      { id: 501, brandId: 1, platform: 'INSTAGRAM', accountName: '@branda.ig', isActive: true, brand: { id: 1, name: 'Brand A' } },
      { id: 502, brandId: 2, platform: 'INSTAGRAM', accountName: '@brandb.ig', isActive: true, brand: { id: 2, name: 'Brand B' } },
    ];

    dbPlans = [
      { id: 701, brandId: 1, platformAccountId: 501, title: 'November 2026 Content Plan', year: 2026, month: 11, monthlyGoals: 'Awareness', notes: '', status: 'DRAFT', brand: { id: 1, name: 'Brand A' }, platformAccount: { id: 501, platform: 'INSTAGRAM', accountName: '@branda.ig', isActive: true } },
      { id: 702, brandId: 2, platformAccountId: 502, title: 'Brand B Nov Plan', year: 2026, month: 11, monthlyGoals: 'Leads', notes: '', status: 'IN_REVIEW', brand: { id: 2, name: 'Brand B' }, platformAccount: { id: 502, platform: 'INSTAGRAM', accountName: '@brandb.ig', isActive: true } },
    ];

    dbItems = [
      { id: 901, contentPlanId: 701, campaignId: null, title: 'Test Post', type: 'POST', scheduledDate: '2026-11-01T00:00:00.000Z', caption: 'Caption A', clientReviewStatus: 'NOT_READY', publishStatus: 'NOT_PUBLISHED' },
      { id: 902, contentPlanId: 702, campaignId: null, title: 'Brand B Post', type: 'POST', scheduledDate: '2026-11-05T00:00:00.000Z', caption: 'Caption B', clientReviewStatus: 'NOT_READY', publishStatus: 'NOT_PUBLISHED' },
    ];

    dbTasks = [];

    global.fetch = vi.fn(async (url, opts = {}) => {
      const path = String(url).replace(/^\/api\/v1/, '');
      const method = (opts.method || 'GET').toUpperCase();
      const body = opts.body ? JSON.parse(opts.body) : null;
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
      if (path === '/auth/me') {
        return { ok: true, status: 200, json: async () => ({ success: true, data: currentUser }) };
      }
      if (path === '/teams') {
        return { ok: true, status: 200, json: async () => ({ success: true, data: { teams: dbTeams, total: dbTeams.length } }) };
      }
      if (path === '/brands') {
        return { ok: true, status: 200, json: async () => ({ success: true, data: { brands: dbBrands, total: dbBrands.length } }) };
      }
      if (path.startsWith('/platform-accounts') && method === 'GET') {
        const u = new URL('http://localhost' + path);
        const bId = u.searchParams.get('brandId');
        const list = bId ? dbAccounts.filter((a) => Number(a.brandId) === Number(bId)) : dbAccounts;
        return { ok: true, status: 200, json: async () => ({ success: true, data: { accounts: list, total: list.length } }) };
      }
      if (path.startsWith('/content-plans') && method === 'GET') {
        const u = new URL('http://localhost' + path);
        const bId = u.searchParams.get('brandId');
        const pId = u.searchParams.get('platformAccountId');
        let list = dbPlans;
        if (bId) list = list.filter((p) => Number(p.brandId) === Number(bId));
        if (pId) list = list.filter((p) => Number(p.platformAccountId) === Number(pId));
        return { ok: true, status: 200, json: async () => ({ success: true, data: { plans: list, total: list.length } }) };
      }
      if (path.startsWith('/content-plans/') && path.endsWith('/status') && method === 'PATCH') {
        const id = Number(path.split('/')[2]);
        const plan = dbPlans.find((p) => Number(p.id) === id);
        plan.status = body.status;
        return { ok: true, status: 200, json: async () => ({ success: true, data: { ...plan } }) };
      }
      if (path.startsWith('/content-items') && method === 'GET') {
        const u = new URL('http://localhost' + path);
        const cpId = u.searchParams.get('contentPlanId');
        const list = cpId ? dbItems.filter((i) => Number(i.contentPlanId) === Number(cpId)) : dbItems;
        return { ok: true, status: 200, json: async () => ({ success: true, data: { items: list, total: list.length } }) };
      }
      if (path === '/tasks' && method === 'GET') {
        return { ok: true, status: 200, json: async () => ({ success: true, data: { tasks: dbTasks, total: dbTasks.length } }) };
      }
      if (path.startsWith('/tasks/content-items/') && path.endsWith('/assign') && method === 'POST') {
        const itemId = Number(path.split('/')[3]);
        const allMembers = dbTeams.flatMap((t) => t.memberships.map((m) => m.user));
        const cUser = allMembers.find((u) => Number(u.id) === Number(body.creationAssigneeId)) || { id: body.creationAssigneeId, fullName: 'Ahmed' };
        const rUser = allMembers.find((u) => Number(u.id) === Number(body.reviewerId)) || { id: body.reviewerId || 102, fullName: 'Sara' };
        const creationTask = { id: 8001, contentItemId: itemId, type: 'CONTENT_CREATION', status: 'TODO', assignedTo: cUser.id, assignee: cUser };
        const reviewTask = { id: 8002, contentItemId: itemId, type: 'REVIEW', status: 'TODO', assignedTo: rUser.id, assignee: rUser };
        dbTasks.push(creationTask, reviewTask);
        return { ok: true, status: 201, json: async () => ({ success: true, data: { creationTask, reviewTask } }) };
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

  it('CONTENT_CREATOR sees Submit to Review on DRAFT plan, never sees Approve or Request Changes, and transitions DRAFT -> IN_REVIEW', async () => {
    await bootAs({ id: 101, fullName: 'Ahmed', email: 'ahmed@orvia.test', role: { name: 'CONTENT_CREATOR' }, isActive: true });
    await waitFor(() => expect(window.S.role).toBe('cc'));

    window.S.page = 'brands';
    window.S.brand = 'Brand A';
    window.S.sub = 'platforms';
    window.view(false);

    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).toContain('November 2026 Content Plan');
      expect(html).toContain('Submit to Review');
      expect(html).not.toContain('>Approve<');
      expect(html).not.toContain('Request Changes');
      expect(html).not.toContain('Assign to');
    });

    await window.transitionMonthlyPlanStatus(701, 'IN_REVIEW');
    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/content-plans/701/status' && c.body.status === 'IN_REVIEW')).toBe(true);

    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).not.toContain('Submit to Review');
      expect(html).not.toContain('>Approve<');
      expect(html).not.toContain('Request Changes');
    });
  });

  it('ACCOUNT_MANAGER never sees Submit to Review on DRAFT, sees Approve & Request Changes on IN_REVIEW, assigns Production & Reviewer directly from Monthly Plan page with strict Brand Team isolation, and persists across refresh', async () => {
    await bootAs({ id: 102, fullName: 'Sara', email: 'sara@orvia.test', role: { name: 'ACCOUNT_MANAGER' }, isActive: true });
    await waitFor(() => expect(window.S.role).toBe('am'));

    // Open Brand A (Plan 701 is currently DRAFT)
    window.S.page = 'brands';
    window.S.brand = 'Brand A';
    window.S.sub = 'platforms';
    window.view(false);

    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).toContain('November 2026 Content Plan');
      // Account Manager MUST NOT see Submit to Review on a DRAFT plan
      expect(html).not.toContain('Submit to Review');
      // Unassigned state & Assign to button visible directly on the Content Item row
      expect(html).toContain('Production:');
      expect(html).toContain('Reviewer:');
      expect(html).toContain('Unassigned');
      expect(html).toContain('Assign to');
    });

    // Move Plan 701 to IN_REVIEW and verify Account Manager now sees Approve and Request Changes (and still NOT Submit to Review)
    dbPlans[0].status = 'IN_REVIEW';
    window.PLAT_UI.accountsLoaded = false;
    window.view(false);

    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).toContain('>Approve<');
      expect(html).toContain('Request Changes');
      expect(html).not.toContain('Submit to Review');
    });

    // Click Assign to on Content Item 901 (Brand A -> Team A)
    window.assignItemTasks(901);
    const prodOpts = [...document.querySelectorAll('#at-creator option')].map((o) => o.textContent).filter((t) => t !== 'Select team member…');
    const revOpts = [...document.querySelectorAll('#at-reviewer option')].map((o) => o.textContent).filter((t) => t !== 'Select team member…');

    // Team A members ONLY (Ahmed, Sara) — never Mona, Karim (Team B) or Ziad (Team C)
    expect(prodOpts).toEqual(['Ahmed', 'Sara']);
    expect(revOpts).toEqual(['Ahmed', 'Sara']);

    // Select Production = Ahmed (101), Reviewer = Sara (102) and save
    document.querySelector('#at-creator').value = '101';
    document.querySelector('#at-reviewer').value = '102';
    await window.saveItemTasks(901);

    const assignCall = apiCalls.find((c) => c.method === 'POST' && c.path === '/tasks/content-items/901/assign');
    expect(assignCall).toBeTruthy();
    expect(assignCall.body).toEqual({ creationAssigneeId: 101, reviewerId: 102 });

    // Immediately displays Production: Ahmed and Reviewer: Sara on Monthly Plan page
    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).toContain('Ahmed');
      expect(html).toContain('Sara');
    });

    // Refresh and verify assignments persist from GET /api/tasks
    window.PLAT_UI.accountsLoaded = false;
    window.view(false);
    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).toContain('Ahmed');
      expect(html).toContain('Sara');
    });

    // Switch to Brand B (Team B) and verify Team B isolation in Assign to dropdown
    window.closeM();
    window.S.brand = 'Brand B';
    window.S.sub = 'platforms';
    window.view(false);

    await waitFor(() => {
      expect(document.getElementById('view').innerHTML).toContain('Brand B Post');
    });

    window.assignItemTasks(902);
    const brandBProdOpts = [...document.querySelectorAll('#at-creator option')].map((o) => o.textContent).filter((t) => t !== 'Select team member…');
    expect(brandBProdOpts).toEqual(['Mona', 'Karim']);
  });

  it('ACCOUNT_MANAGER sees Attach link ONLY on tasks assigned to themselves (manaracc) and NOT on tasks assigned to another user (manar), while still viewing and managing team tasks', async () => {
    const manar = { id: 101, fullName: 'manar', email: 'manar@orvia.test', role: { name: 'CONTENT_CREATOR' }, isActive: true };
    const manaracc = { id: 102, fullName: 'manaracc', email: 'manaracc@orvia.test', role: { name: 'ACCOUNT_MANAGER' }, isActive: true };

    dbTasks = [
      {
        id: 5001,
        title: 'Review: testttt',
        type: 'REVIEW',
        status: 'TODO',
        priority: 'MEDIUM',
        assignedTo: 102,
        assignee: manaracc,
        createdBy: 102,
        creator: manaracc,
        contentItemId: 901,
        plannedDeadline: '2026-11-16T00:00:00.000Z',
        effectiveDeadline: '2026-11-16T00:00:00.000Z',
        contentItem: {
          id: 901,
          title: 'testttt',
          contentPlan: {
            id: 701,
            title: 'Monthly plan 11/2026',
            brand: { id: 1, name: 'testbrand' },
            platformAccount: { id: 501, accountName: '@brand.eg' },
          },
        },
      },
      {
        id: 5002,
        title: 'Create: testttt',
        type: 'CONTENT_CREATION',
        status: 'TODO',
        priority: 'MEDIUM',
        assignedTo: 101,
        assignee: manar,
        createdBy: 102,
        creator: manaracc,
        contentItemId: 901,
        plannedDeadline: '2026-11-15T00:00:00.000Z',
        effectiveDeadline: '2026-11-15T00:00:00.000Z',
        contentItem: {
          id: 901,
          title: 'testttt',
          contentPlan: {
            id: 701,
            title: 'Monthly plan 11/2026',
            brand: { id: 1, name: 'testbrand' },
            platformAccount: { id: 501, accountName: '@brand.eg' },
          },
        },
      },
    ];

    await bootAs(manaracc);
    await waitFor(() => expect(window.S.role).toBe('am'));

    // Switch to Tasks (team view)
    window.S.page = 'tasks';
    window.S.tw = 'team';
    window.S.tv = 'rows';
    window.view(false);

    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).toContain('Review: testttt');
      expect(html).toContain('Create: testttt');
    });

    const rows = [...document.querySelectorAll('#view tbody tr')];
    const reviewRow = rows.find((r) => r.textContent.includes('Review: testttt'));
    const createRow = rows.find((r) => r.textContent.includes('Create: testttt'));

    expect(reviewRow).toBeTruthy();
    expect(createRow).toBeTruthy();

    // Task A (Review: testttt -> assigned to manaracc, TODO waiting for creation submission) MUST NOT show Complete Task or Attach link
    expect(reviewRow.innerHTML).not.toContain('Complete Task');
    expect(reviewRow.innerHTML).not.toContain('Attach link');

    // Task B (Create: testttt -> assigned to manar) is visible & manageable (Details/Edit/Cancel), and MUST NOT show Submit for review, Complete Task, or Attach link to manaracc
    expect(createRow.innerHTML).not.toContain('Submit for review');
    expect(createRow.innerHTML).not.toContain('Complete Task');
    expect(createRow.innerHTML).not.toContain('Attach link');
    expect(createRow.innerHTML).toContain('Details');
    expect(createRow.innerHTML).toContain('Edit');

    // When Creation task is submitted and Review task moves to IN_REVIEW, AM sees Approve & Request changes
    window.findTaskById(5002).status = 'SUBMITTED';
    window.findTaskById(5001).status = 'IN_REVIEW';
    window.tdet(5001);
    expect(document.getElementById('view').innerHTML).toContain('Review: testttt');
    expect(document.getElementById('view').innerHTML).toContain('Approve');
    expect(document.getElementById('view').innerHTML).toContain('Request changes');

    // And calling submitTaskModal(5002) or openCompleteTaskModal(5002) directly is guarded and does not open a modal
    window.submitTaskModal(5002);
    expect(document.querySelector('.ov .dlg')).toBeNull();
    window.openCompleteTaskModal(5002);
    expect(document.querySelector('.ov .dlg')).toBeNull();
  });
});
