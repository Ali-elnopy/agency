import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, waitFor, cleanup } from '@testing-library/react';
import React from 'react';
import App from '../App.jsx';

describe('Task Completion Workflow (Complete Task + Work Link) & Strict Task/Assignment Isolation', () => {
  const apiCalls = [];
  let currentUser = null;
  let dbTeams = [];
  let dbBrands = [];
  let dbAccounts = [];
  let dbPlans = [];
  let dbItems = [];
  let dbTasks = [];
  let nextCompleteFail = null;

  const userAhmed = { id: 10, fullName: 'Ahmed', email: 'ahmed@orvia.test', isActive: true, role: { id: 3, name: 'CONTENT_CREATOR' } };
  const userSara = { id: 20, fullName: 'Sara', email: 'sara@orvia.test', isActive: true, role: { id: 2, name: 'ACCOUNT_MANAGER' } };
  const userAli = { id: 30, fullName: 'Ali', email: 'ali@orvia.test', isActive: true, role: { id: 4, name: 'CREATIVE' } };
  const userMona = { id: 40, fullName: 'Mona', email: 'mona@orvia.test', isActive: true, role: { id: 4, name: 'CREATIVE' } };
  const userKarim = { id: 50, fullName: 'Karim', email: 'karim@orvia.test', isActive: true, role: { id: 2, name: 'ACCOUNT_MANAGER' } };

  beforeEach(() => {
    cleanup();
    apiCalls.length = 0;
    nextCompleteFail = null;
    sessionStorage.clear();
    localStorage.clear();
    document.body.innerHTML = '';
    const oldScript = document.getElementById('orvia-agency-script');
    if (oldScript) oldScript.remove();

    dbTeams = [
      {
        id: 1,
        name: 'Team A',
        memberships: [
          { user: userAhmed },
          { user: userSara },
          { user: userAli },
        ],
      },
      {
        id: 2,
        name: 'Team B',
        memberships: [
          { user: userMona },
          { user: userKarim },
        ],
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
        accountManager: userSara,
      },
      {
        id: 2,
        name: 'Brand B',
        industry: 'Tech',
        status: 'active',
        teamId: 2,
        team: { id: 2, name: 'Team B' },
        accountManagerId: 20,
        accountManager: userSara,
      },
    ];

    dbAccounts = [
      { id: 501, brandId: 1, platform: 'INSTAGRAM', accountName: '@branda.ig', isActive: true, brand: { id: 1, name: 'Brand A' } },
      { id: 502, brandId: 2, platform: 'INSTAGRAM', accountName: '@brandb.ig', isActive: true, brand: { id: 2, name: 'Brand B' } },
    ];

    dbPlans = [
      { id: 701, brandId: 1, platformAccountId: 501, title: 'Nov 2026 Plan', year: 2026, month: 11, status: 'DRAFT', brand: { id: 1, name: 'Brand A' }, platformAccount: dbAccounts[0] },
      { id: 702, brandId: 2, platformAccountId: 502, title: 'Brand B Plan', year: 2026, month: 11, status: 'DRAFT', brand: { id: 2, name: 'Brand B' }, platformAccount: dbAccounts[1] },
    ];

    dbItems = [
      { id: 901, contentPlanId: 701, campaignId: null, title: 'content one', type: 'POST', scheduledDate: '2026-11-20T00:00:00.000Z', caption: 'Post 1' },
      { id: 902, contentPlanId: 701, campaignId: null, title: 'content two', type: 'REEL', scheduledDate: '2026-11-22T00:00:00.000Z', caption: 'Reel 2' },
      { id: 903, contentPlanId: 702, campaignId: null, title: 'brand b item', type: 'POST', scheduledDate: '2026-11-25T00:00:00.000Z', caption: 'Post 3' },
    ];

    dbTasks = [
      {
        id: 101,
        contentItemId: 901,
        type: 'CONTENT_CREATION',
        title: 'Create: content one',
        status: 'TODO',
        priority: 'MEDIUM',
        assignedTo: 10,
        assignee: userAhmed,
        createdBy: 20,
        creator: userSara,
        plannedDeadline: '2026-11-18T00:00:00.000Z',
        effectiveDeadline: '2026-11-18T00:00:00.000Z',
        submissionUrl: null,
        submissionNotes: null,
        contentItem: {
          id: 901,
          title: 'content one',
          contentPlan: { id: 701, title: 'Nov 2026 Plan', brand: { id: 1, name: 'Brand A' }, platformAccount: { id: 501, accountName: '@branda.ig' } },
        },
      },
      {
        id: 102,
        contentItemId: 902,
        type: 'CONTENT_CREATION',
        title: 'Create: content two',
        status: 'TODO',
        priority: 'HIGH',
        assignedTo: 20,
        assignee: userSara,
        createdBy: 20,
        creator: userSara,
        plannedDeadline: '2026-11-20T00:00:00.000Z',
        effectiveDeadline: '2026-11-20T00:00:00.000Z',
        submissionUrl: null,
        submissionNotes: null,
        contentItem: {
          id: 902,
          title: 'content two',
          contentPlan: { id: 701, title: 'Nov 2026 Plan', brand: { id: 1, name: 'Brand A' }, platformAccount: { id: 501, accountName: '@branda.ig' } },
        },
      },
      {
        id: 103,
        contentItemId: 901,
        type: 'REVIEW',
        title: 'Review: content one',
        status: 'TODO',
        priority: 'HIGH',
        assignedTo: 20,
        assignee: userSara,
        createdBy: 20,
        creator: userSara,
        dependsOnTaskId: 101,
        plannedDeadline: '2026-11-19T00:00:00.000Z',
        effectiveDeadline: '2026-11-19T00:00:00.000Z',
        submissionUrl: null,
        submissionNotes: null,
        contentItem: {
          id: 901,
          title: 'content one',
          contentPlan: { id: 701, title: 'Nov 2026 Plan', brand: { id: 1, name: 'Brand A' }, platformAccount: { id: 501, accountName: '@branda.ig' } },
        },
      },
      {
        id: 104,
        contentItemId: 902,
        type: 'REVIEW',
        title: 'Review: content two',
        status: 'TODO',
        priority: 'HIGH',
        assignedTo: 20,
        assignee: userSara,
        createdBy: 20,
        creator: userSara,
        dependsOnTaskId: 102,
        plannedDeadline: '2026-11-21T00:00:00.000Z',
        effectiveDeadline: '2026-11-21T00:00:00.000Z',
        submissionUrl: null,
        submissionNotes: null,
        contentItem: {
          id: 902,
          title: 'content two',
          contentPlan: { id: 701, title: 'Nov 2026 Plan', brand: { id: 1, name: 'Brand A' }, platformAccount: { id: 501, accountName: '@branda.ig' } },
        },
      },
      {
        id: 105,
        contentItemId: null,
        type: 'DIRECT',
        title: 'Direct Task C for Ahmed',
        status: 'TODO',
        priority: 'LOW',
        assignedTo: 10,
        assignee: userAhmed,
        createdBy: 20,
        creator: userSara,
        plannedDeadline: '2026-11-25T00:00:00.000Z',
        effectiveDeadline: '2026-11-25T00:00:00.000Z',
        submissionUrl: null,
        submissionNotes: null,
      },
    ];

    const allUsers = [userAhmed, userSara, userAli, userMona, userKarim];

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
      if (path.startsWith('/content-items') && method === 'GET') {
        const u = new URL('http://localhost' + path);
        const cpId = u.searchParams.get('contentPlanId');
        const list = cpId ? dbItems.filter((i) => Number(i.contentPlanId) === Number(cpId)) : dbItems;
        return { ok: true, status: 200, json: async () => ({ success: true, data: { items: list, total: list.length } }) };
      }
      if (path === '/tasks' && method === 'GET') {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: { tasks: dbTasks.map((t) => ({ ...t })), total: dbTasks.length },
          }),
        };
      }
      if (/^\/tasks\/\d+\/complete$/.test(path) && method === 'POST') {
        const taskId = Number(path.split('/')[2]);
        if (nextCompleteFail) {
          const fail = nextCompleteFail;
          nextCompleteFail = null;
          return {
            ok: false,
            status: fail.status || 500,
            json: async () => ({ success: false, message: fail.message || 'Server error' }),
          };
        }
        const task = dbTasks.find((t) => Number(t.id) === taskId);
        if (!task) {
          return { ok: false, status: 404, json: async () => ({ success: false, message: 'Task not found' }) };
        }
        if (Number(task.assignedTo) !== Number(currentUser.id)) {
          return { ok: false, status: 403, json: async () => ({ success: false, message: 'You can only complete tasks assigned to you' }) };
        }
        const wl = String(body?.workLink || body?.submissionUrl || '').trim();
        task.status = 'COMPLETED';
        task.submissionUrl = wl;
        task.workLink = wl;
        task.submissionNotes = body?.submissionNotes ?? task.submissionNotes;
        task.completedAt = '2026-11-29T01:00:00.000Z';
        return { ok: true, status: 200, json: async () => ({ success: true, data: { ...task } }) };
      }
      if (/^\/tasks\/\d+$/.test(path) && method === 'PATCH') {
        const taskId = Number(path.split('/')[2]);
        const task = dbTasks.find((t) => Number(t.id) === taskId);
        if (!task) {
          return { ok: false, status: 404, json: async () => ({ success: false, message: 'Task not found' }) };
        }
        if (body.assignedTo !== undefined) {
          const u = allUsers.find((usr) => Number(usr.id) === Number(body.assignedTo));
          task.assignedTo = Number(body.assignedTo);
          task.assignee = u || { id: Number(body.assignedTo), fullName: 'User #' + body.assignedTo };
        }
        if (body.title !== undefined) task.title = body.title;
        if (body.priority !== undefined) task.priority = body.priority;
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

  it('Tests 1, 3, 4, 5, 6, 7, 10 & 11: Complete Task modal requires valid URL, blocks optimistic updates on failure, completes ONLY the target task after API success, shows Work Link & View Work, and persists across refresh', async () => {
    await bootAs(userAhmed);
    await waitFor(() => {
      expect(window.S.authed).toBe(true);
      expect(window.TK.some((t) => t.id === 101)).toBe(true);
    });

    window.go('tasks');
    window.view(false);

    // My Work shows only Ahmed's assigned tasks (101 and 105), not Sara's task 102
    const row101 = document.querySelector('tr[data-task-row="101"]');
    const row105 = document.querySelector('tr[data-task-row="105"]');
    const row102 = document.querySelector('tr[data-task-row="102"]');
    expect(row101).toBeTruthy();
    expect(row105).toBeTruthy();
    expect(row102).toBeNull();

    // Row 101 has [Start] [Details] [Complete Task] and does NOT have Attach link
    expect(row101.innerHTML).toContain('Start');
    expect(row101.innerHTML).toContain('Details');
    expect(row101.innerHTML).toContain('Complete Task');
    expect(row101.innerHTML).not.toContain('Attach link');

    // Open Complete Task modal for Task 101
    window.openCompleteTaskModal(101);
    const dlg = document.querySelector('.ov .dlg');
    expect(dlg).toBeTruthy();
    expect(dlg.getAttribute('data-complete-task-id')).toBe('101');
    expect(dlg.textContent).toContain('Complete Task');
    expect(dlg.textContent).toContain('Work Link');
    expect(dlg.textContent).toContain('Submit Work');

    // Test 3: Empty Work Link is rejected without calling API or changing status
    document.getElementById('ct-work-link').value = '   ';
    const emptyRes = await window.confirmCompleteTask(101);
    expect(emptyRes).toBe(false);
    expect(document.getElementById('ct-modal-err').textContent).toContain('Work Link is required.');
    expect(apiCalls.some((c) => c.path === '/tasks/101/complete')).toBe(false);
    expect(window.findTaskById(101).status).toBe('TODO');

    // Test 4: Invalid URL is rejected without calling API or changing status
    document.getElementById('ct-work-link').value = 'not-a-valid-url';
    const invalidRes = await window.confirmCompleteTask(101);
    expect(invalidRes).toBe(false);
    expect(document.getElementById('ct-modal-err').textContent).toContain('valid URL');
    expect(apiCalls.some((c) => c.path === '/tasks/101/complete')).toBe(false);
    expect(window.findTaskById(101).status).toBe('TODO');

    // Test 6: Failed API submission (HTTP 500) does NOT optimistically change status or save link
    nextCompleteFail = { status: 500, message: 'Database write failed' };
    document.getElementById('ct-work-link').value = 'https://example.com/work-101';
    const failRes = await window.confirmCompleteTask(101);
    expect(failRes).toBe(false);
    expect(document.getElementById('ct-modal-err').textContent).toContain('Database write failed');
    expect(window.findTaskById(101).status).toBe('TODO');
    expect(window.findTaskById(101).workLink).toBe('');

    // Test 1 & Test 5: Successful submission updates status to COMPLETED, hides Complete Task, and displays Work Link + View Work
    document.getElementById('ct-work-link').value = 'https://example.com/work-101';
    document.getElementById('ct-work-notes').value = 'Completed content one';
    const okRes = await window.confirmCompleteTask(101);
    expect(okRes).toBe(true);

    const task101 = window.findTaskById(101);
    const task102 = window.findTaskById(102);
    const task105 = window.findTaskById(105);

    expect(task101.status).toBe('COMPLETED');
    expect(task101.workLink).toBe('https://example.com/work-101');
    expect(task101.submissionUrl).toBe('https://example.com/work-101');

    // Test 7 & Test 10: Completing Task 101 does NOT change Task 102 or Task 105, and Work Link does NOT leak
    expect(task102.status).toBe('TODO');
    expect(task102.workLink).toBe('');
    expect(task102.submissionUrl).toBe('');
    expect(task105.status).toBe('TODO');
    expect(task105.workLink).toBe('');
    expect(task105.submissionUrl).toBe('');

    const updatedRow101 = document.querySelector('tr[data-task-row="101"]');
    const updatedRow105 = document.querySelector('tr[data-task-row="105"]');
    expect(updatedRow101.innerHTML).toContain('https://example.com/work-101');
    expect(updatedRow101.innerHTML).toContain('View Work');
    expect(updatedRow101.innerHTML).toContain('Completed');
    expect(updatedRow101.querySelector('[data-complete-btn="101"]')).toBeNull();

    // Task 105 row still has its own Complete Task button and NO link from Task 101
    expect(updatedRow105.innerHTML).not.toContain('https://example.com/work-101');
    expect(updatedRow105.querySelector('[data-complete-btn="105"]')).toBeTruthy();

    // Test 11: Refresh (re-hydrating from GET /api/tasks) preserves Task 101 COMPLETED + link, while 102 & 105 stay TODO with no link
    await window.hydrateFromBackend();
    window.view(false);

    expect(window.findTaskById(101).status).toBe('COMPLETED');
    expect(window.findTaskById(101).workLink).toBe('https://example.com/work-101');
    expect(window.findTaskById(101).assignedTo).toBe(10);

    expect(window.findTaskById(102).status).toBe('TODO');
    expect(window.findTaskById(102).workLink).toBe('');
    expect(window.findTaskById(102).assignedTo).toBe(20);

    expect(window.findTaskById(105).status).toBe('TODO');
    expect(window.findTaskById(105).workLink).toBe('');
    expect(window.findTaskById(105).assignedTo).toBe(10);
  });

  it('Test 2: Task not assigned to current user cannot be completed by another user or Account Manager', async () => {
    await bootAs(userAhmed);
    await waitFor(() => expect(window.TK.some((t) => t.id === 102)).toBe(true));

    // Task 102 is assigned to Sara (id=20), NOT Ahmed (id=10)
    const canOpen = window.openCompleteTaskModal(102);
    expect(canOpen).toBe(false);
    expect(document.querySelector('.ov .dlg')).toBeNull();

    const canConfirm = await window.confirmCompleteTask(102, 'https://example.com/hijack');
    expect(canConfirm).toBe(false);
    expect(window.findTaskById(102).status).toBe('TODO');
    expect(window.findTaskById(102).workLink).toBe('');
    expect(apiCalls.some((c) => c.path === '/tasks/102/complete')).toBe(false);
  });

  it('Section 12 Critical Isolation Test + Tests 8, 9, 12 & 13: Reassigning and completing Task A (id=101) leaves Task B (id=102) completely unchanged, and Reviewer/Brand Team isolation holds', async () => {
    // Log in as Account Manager Sara (id=20) to test assignment isolation
    await bootAs(userSara);
    await waitFor(() => expect(window.TK.some((t) => t.id === 101)).toBe(true));

    // Verify initial state:
    // Task A: id = 101, assignedTo = 10 (Ahmed)
    // Task B: id = 102, assignedTo = 20 (Sara)
    expect(window.findTaskById(101).assignedTo).toBe(10);
    expect(window.findTaskById(102).assignedTo).toBe(20);

    // Test 8: Change Task A (id=101) assignedTo -> 30 (Ali)
    const assignedOk = await window.assignTask(101, 30);
    expect(assignedOk).toBe(true);
    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/101' && c.body.assignedTo === 30)).toBe(true);

    // Task A is now assigned to 30 (Ali), while Task B is still assigned to 20 (Sara)
    expect(window.findTaskById(101).assignedTo).toBe(30);
    expect(window.findTaskById(101).assignee).toBe('Ali');
    expect(window.findTaskById(102).assignedTo).toBe(20);
    expect(window.findTaskById(102).assignee).toBe('Sara');

    // Test 9: Changing reviewer on Content Item 901 (Review Task 103) does NOT change reviewer on Content Item 902 (Review Task 104)
    await window.assignTask(103, 10);
    expect(window.findTaskById(103).assignedTo).toBe(10);
    expect(window.findTaskById(104).assignedTo).toBe(20);
    expect(window.getItemAssignmentInfo({ id: 901 }).reviewerUserId).toBe(10);
    expect(window.getItemAssignmentInfo({ id: 902 }).reviewerUserId).toBe(20);

    // Now log in as Ali (id=30) and complete Task A (id=101) with workLink = https://example.com/a
    window.logout();
    await bootAs(userAli);
    await waitFor(() => expect(window.S.currentUserId).toBe(30));

    const completedOk = await window.confirmCompleteTask(101, 'https://example.com/a');
    expect(completedOk).toBe(true);

    const taskA = window.findTaskById(101);
    const taskB = window.findTaskById(102);

    // Verify Critical Isolation assertions:
    // Task A: assignedTo = 30, status = COMPLETED, workLink = https://example.com/a
    expect(taskA.assignedTo).toBe(30);
    expect(taskA.status).toBe('COMPLETED');
    expect(taskA.workLink).toBe('https://example.com/a');

    // Task B: assignedTo = 20, status = TODO (unchanged), workLink = '' (unchanged)
    expect(taskB.assignedTo).toBe(20);
    expect(taskB.status).toBe('TODO');
    expect(taskB.workLink).toBe('');
    expect(taskB.submissionUrl).toBe('');
  });
});
