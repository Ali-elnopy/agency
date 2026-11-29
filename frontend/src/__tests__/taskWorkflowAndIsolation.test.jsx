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
  const userMostafa = { id: 60, fullName: 'Mostafa', email: 'mostafa@orvia.test', isActive: true, role: { id: 5, name: 'EMPLOYEE' }, jobTitle: { id: 7, name: 'Graphic Designer' } };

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
      const body = opts.body instanceof FormData ? opts.body : (opts.body ? JSON.parse(opts.body) : null);
      apiCalls.push({ method, path, body });

      if (path === '/files/upload' && method === 'POST') {
        return { ok: true, status: 201, json: async () => ({ success: true, data: { url: '/api/files/design.png', filename: 'design.png' } }) };
      }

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
      if (/^\/tasks\/\d+\/submit$/.test(path) && method === 'POST') {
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
        const roleName = String(currentUser?.role?.name || '').toUpperCase();
        const jtName = String(currentUser?.jobTitle?.name || '').toLowerCase();
        const isCreator = roleName === 'CONTENT_CREATOR' || roleName === 'CREATOR' || (roleName === 'EMPLOYEE' && jtName === 'content creator');
        if (roleName !== 'CREATIVE' && !isCreator) {
          return { ok: false, status: 403, json: async () => ({ success: false, message: 'Only creative users or content creators can submit content tasks' }) };
        }
        const task = dbTasks.find((t) => Number(t.id) === taskId);
        if (!task) {
          return { ok: false, status: 404, json: async () => ({ success: false, message: 'Task not found' }) };
        }
        if (Number(task.assignedTo) !== Number(currentUser.id)) {
          return { ok: false, status: 403, json: async () => ({ success: false, message: 'You can only submit tasks assigned to you' }) };
        }
        task.status = 'SUBMITTED';
        task.submissionUrl = body?.submissionUrl ?? null;
        task.submissionNotes = body?.submissionNotes ?? null;
        const rv = dbTasks.find((t) => t.type === 'REVIEW' && Number(t.dependsOnTaskId) === taskId);
        if (rv) rv.status = 'IN_REVIEW';
        return { ok: true, status: 200, json: async () => ({ success: true, data: { ...task } }) };
      }
      if (/^\/tasks\/\d+\/review$/.test(path) && method === 'PATCH') {
        const taskId = Number(path.split('/')[2]);
        const target = dbTasks.find((t) => Number(t.id) === taskId);
        if (!target) {
          return { ok: false, status: 404, json: async () => ({ success: false, message: 'Task not found' }) };
        }
        const creationTask = target.type === 'REVIEW'
          ? dbTasks.find((t) => Number(t.id) === Number(target.dependsOnTaskId))
          : target;
        const reviewTask = target.type === 'REVIEW'
          ? target
          : dbTasks.find((t) => t.type === 'REVIEW' && Number(t.dependsOnTaskId) === Number(target.id));
        const isApproved = body?.decision === 'COMPLETED';
        if (creationTask) {
          creationTask.status = body.decision;
          creationTask.completedAt = isApproved ? '2026-11-29T02:00:00.000Z' : null;
        }
        if (reviewTask) {
          reviewTask.status = body.decision;
          reviewTask.completedAt = isApproved ? '2026-11-29T02:00:00.000Z' : null;
          if (body?.notes !== undefined) reviewTask.description = body.notes;
        }
        const item = creationTask?.contentItemId ? dbItems.find((i) => Number(i.id) === Number(creationTask.contentItemId)) : null;
        if (item && isApproved) {
          item.clientReviewStatus = 'PENDING_CLIENT_REVIEW';
        }
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: {
              creationTask: creationTask ? { ...creationTask } : null,
              reviewTask: reviewTask ? { ...reviewTask } : null,
              ...(item ? { contentItem: { ...item } } : {}),
            },
          }),
        };
      }
      if (/^\/tasks\/\d+\/attach$/.test(path) && method === 'PATCH') {
        const taskId = Number(path.split('/')[2]);
        const task = dbTasks.find((t) => Number(t.id) === taskId);
        if (!task) {
          return { ok: false, status: 404, json: async () => ({ success: false, message: 'Task not found' }) };
        }
        task.submissionUrl = body?.submissionUrl ?? null;
        task.submissionNotes = body?.submissionNotes ?? task.submissionNotes;
        return { ok: true, status: 200, json: async () => ({ success: true, data: { ...task } }) };
      }
      if (/^\/tasks\/\d+\/status$/.test(path) && method === 'PATCH') {
        const taskId = Number(path.split('/')[2]);
        const task = dbTasks.find((t) => Number(t.id) === taskId);
        if (!task) {
          return { ok: false, status: 404, json: async () => ({ success: false, message: 'Task not found' }) };
        }
        task.status = body.status;
        if (body.status === 'SUBMITTED' && (task.type === 'CONTENT_CREATION' || task.type === 'CONTENT_MODIFICATION')) {
          const rv = dbTasks.find((t) => t.type === 'REVIEW' && Number(t.dependsOnTaskId) === taskId);
          if (rv) rv.status = 'IN_REVIEW';
        }
        if (body.status === 'COMPLETED') task.completedAt = '2026-11-29T02:00:00.000Z';
        return { ok: true, status: 200, json: async () => ({ success: true, data: { ...task } }) };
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

  it('Tests 1, 3, 4, 5, 6, 7, 10 & 11: Submit for review -> Account Manager Request Changes -> Resubmit -> Approve completes both Creation & Review tasks (plus Direct task review) with strict isolation', async () => {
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

    // Row 101 has [Start] [Submit for review] [Details] and does NOT allow direct Complete Task
    expect(row101.innerHTML).toContain('Start');
    expect(row101.innerHTML).toContain('Submit for review');
    expect(row101.innerHTML).toContain('Details');
    expect(row101.querySelector('[data-complete-btn="101"]')).toBeNull();

    // Open Submit for review modal for Task 101
    window.submitTaskModal(101);
    const dlg = document.querySelector('.ov .dlg');
    expect(dlg).toBeTruthy();
    expect(dlg.getAttribute('data-submit-task-id')).toBe('101');
    expect(dlg.textContent).toContain('Submit for review');

    // Empty URL rejected without calling API
    document.getElementById('st-url').value = '   ';
    expect(await window.confirmSubmitTask(101)).toBe(false);
    expect(document.getElementById('st-modal-err').textContent).toContain('Work Link is required.');
    expect(apiCalls.some((c) => c.path === '/tasks/101/submit')).toBe(false);
    expect(window.findTaskById(101).status).toBe('TODO');

    // Invalid URL rejected without calling API
    document.getElementById('st-url').value = 'not-a-valid-url';
    expect(await window.confirmSubmitTask(101)).toBe(false);
    expect(document.getElementById('st-modal-err').textContent).toContain('valid http:// or https://');
    expect(apiCalls.some((c) => c.path === '/tasks/101/submit')).toBe(false);

    // Failed API submission (HTTP 500) does NOT optimistically change status or save link
    nextCompleteFail = { status: 500, message: 'Database write failed' };
    document.getElementById('st-url').value = 'https://example.com/work-101-v1';
    expect(await window.confirmSubmitTask(101)).toBe(false);
    expect(document.getElementById('st-modal-err').textContent).toContain('Database write failed');
    expect(window.findTaskById(101).status).toBe('TODO');
    expect(window.findTaskById(101).workLink).toBe('');

    // Successful submit calls POST /tasks/101/submit -> 101 SUBMITTED, Review 103 IN_REVIEW, 102 & 105 untouched
    document.getElementById('st-url').value = 'https://example.com/work-101-v1';
    document.getElementById('st-notes').value = 'Ready for AM review';
    expect(await window.confirmSubmitTask(101)).toBe(true);

    expect(apiCalls.some((c) => c.method === 'POST' && c.path === '/tasks/101/submit' && c.body.submissionUrl === 'https://example.com/work-101-v1')).toBe(true);
    expect(window.findTaskById(101).status).toBe('SUBMITTED');
    expect(window.findTaskById(101).workLink).toBe('https://example.com/work-101-v1');
    expect(window.findTaskById(103).status).toBe('IN_REVIEW');
    expect(window.findTaskById(102).status).toBe('TODO');
    expect(window.findTaskById(102).workLink).toBe('');
    expect(window.findTaskById(105).status).toBe('TODO');
    expect(window.findTaskById(105).workLink).toBe('');

    // Direct Task 105 submit uses PATCH /attach + PATCH /status (SUBMITTED)
    window.submitTaskModal(105);
    document.getElementById('st-url').value = 'https://example.com/direct-105';
    document.getElementById('st-notes').value = 'Direct task done';
    expect(await window.confirmSubmitTask(105)).toBe(true);
    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/105/attach')).toBe(true);
    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/105/status' && c.body.status === 'SUBMITTED')).toBe(true);
    expect(window.findTaskById(105).status).toBe('SUBMITTED');

    // Account Manager (Sara) logs in -> sees Review task 103 in My Work with View Work, Approve, Request changes
    window.logout();
    await bootAs(userSara);
    await waitFor(() => expect(window.S.role).toBe('am'));
    window.go('tasks');
    window.view(false);

    const row103 = document.querySelector('tr[data-task-row="103"]');
    expect(row103).toBeTruthy();
    expect(row103.innerHTML).toContain('https://example.com/work-101-v1');
    expect(row103.innerHTML).toContain('View Work');
    expect(row103.innerHTML).toContain('Approve');
    expect(row103.innerHTML).toContain('Request changes');

    // Sara requests changes on Review task 103 -> calls PATCH /tasks/103/review (NEEDS_CHANGES)
    window.reviewChangesModal(103);
    document.getElementById('rc-notes').value = 'Please update the CTA headline';
    expect(await window.confirmReviewChanges(103)).toBe(true);

    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/103/review' && c.body.decision === 'NEEDS_CHANGES' && c.body.notes === 'Please update the CTA headline')).toBe(true);
    expect(window.findTaskById(101).status).toBe('NEEDS_CHANGES');
    expect(window.findTaskById(103).status).toBe('NEEDS_CHANGES');

    // Sara approves Direct task 105 from Team Tasks -> calls PATCH /tasks/105/status (COMPLETED)
    window.S.tw = 'team';
    window.view(false);
    const teamRow105 = document.querySelector('tr[data-task-row="105"]');
    expect(teamRow105.innerHTML).toContain('Approve');
    expect(await window.approveTaskReview(105)).toBe(true);
    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/105/status' && c.body.status === 'COMPLETED')).toBe(true);
    expect(window.findTaskById(105).status).toBe('COMPLETED');

    // Ahmed logs back in -> sees feedback on Task 101 and resubmits v2
    window.logout();
    await bootAs(userAhmed);
    await waitFor(() => expect(window.S.currentUserId).toBe(10));
    window.go('tasks');
    window.view(false);
    expect(document.querySelector('tr[data-task-row="101"]').textContent).toContain('Please update the CTA headline');

    window.submitTaskModal(101);
    document.getElementById('st-url').value = 'https://example.com/work-101-v2';
    document.getElementById('st-notes').value = 'Updated CTA headline';
    expect(await window.confirmSubmitTask(101)).toBe(true);
    expect(window.findTaskById(101).status).toBe('SUBMITTED');
    expect(window.findTaskById(103).status).toBe('IN_REVIEW');

    // Sara logs in and clicks Approve -> PATCH /tasks/103/review (COMPLETED) -> BOTH 101 & 103 become COMPLETED
    window.logout();
    await bootAs(userSara);
    await waitFor(() => expect(window.S.role).toBe('am'));
    expect(await window.approveTaskReview(103)).toBe(true);

    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/103/review' && c.body.decision === 'COMPLETED')).toBe(true);
    expect(window.findTaskById(101).status).toBe('COMPLETED');
    expect(window.findTaskById(103).status).toBe('COMPLETED');

    // Refresh from backend preserves COMPLETED state & work link while Task 102 stays TODO with no link
    await window.hydrateFromBackend();
    window.view(false);
    expect(window.findTaskById(101).status).toBe('COMPLETED');
    expect(window.findTaskById(101).workLink).toBe('https://example.com/work-101-v2');
    expect(window.findTaskById(103).status).toBe('COMPLETED');
    expect(window.findTaskById(105).status).toBe('COMPLETED');
    expect(window.findTaskById(102).status).toBe('TODO');
    expect(window.findTaskById(102).workLink).toBe('');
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

  it('EMPLOYEE with Graphic Designer job title (Mostafa) can submit CONTENT_CREATION task via attach + status and AM approves it to COMPLETED', async () => {
    dbTasks[0].assignedTo = 60;
    dbTasks[0].assignee = userMostafa;

    await bootAs(userMostafa);
    await waitFor(() => {
      expect(window.S.currentUserId).toBe(60);
      expect(window.S.role).toBe('emp');
      expect(window.S.backendRole).toBe('EMPLOYEE');
      expect(window.S.jobTitle).toBe('Graphic Designer');
    });

    window.go('tasks');
    window.view(false);
    expect(document.querySelector('tr[data-task-row="101"]')?.innerHTML).toContain('Submit for review');

    window.submitTaskModal(101);
    document.getElementById('st-url').value = 'https://images.openai.com/design-101.png';
    document.getElementById('st-notes').value = 'Graphic design attached';
    expect(await window.confirmSubmitTask(101)).toBe(true);

    // Did not hit 403 on /submit; used /attach + /status SUBMITTED cleanly
    expect(apiCalls.some((c) => c.path === '/tasks/101/submit')).toBe(false);
    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/101/attach')).toBe(true);
    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/101/status' && c.body.status === 'SUBMITTED')).toBe(true);
    expect(window.findTaskById(101).status).toBe('SUBMITTED');
    expect(window.findTaskById(103).status).toBe('IN_REVIEW');

    // Account Manager Sara sees the submitted design and approves -> both Creation & Review become COMPLETED
    window.logout();
    await bootAs(userSara);
    await waitFor(() => expect(window.S.role).toBe('am'));
    expect(await window.approveTaskReview(103)).toBe(true);
    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/103/review' && c.body.decision === 'COMPLETED')).toBe(true);
    expect(window.findTaskById(101).status).toBe('COMPLETED');
    expect(window.findTaskById(103).status).toBe('COMPLETED');
  });

  it('submits work using Work Link and Message/Notes only (no file upload) and displays Changes Requested status & feedback prominently', async () => {
    dbTasks[0].assignedTo = 60;
    dbTasks[0].assignee = userMostafa;
    await bootAs(userMostafa);
    await waitFor(() => expect(window.S.currentUserId).toBe(60));

    window.submitTaskModal(101);
    expect(document.getElementById('st-file')).toBeNull();
    document.getElementById('st-url').value = 'https://www.figma.com/file/mostafa-design-v1';
    document.getElementById('st-notes').value = 'Initial hero design ready for review';
    expect(await window.confirmSubmitTask(101)).toBe(true);

    expect(apiCalls.some((call) => call.path === '/files/upload')).toBe(false);
    expect(apiCalls.some((call) => call.method === 'PATCH' && call.path === '/tasks/101/attach' && call.body.submissionUrl === 'https://www.figma.com/file/mostafa-design-v1' && call.body.submissionNotes === 'Initial hero design ready for review')).toBe(true);
    expect(apiCalls.some((call) => call.method === 'PATCH' && call.path === '/tasks/101/status' && call.body.status === 'SUBMITTED')).toBe(true);

    // Account Manager requests changes with feedback
    await bootAs(userSara);
    await waitFor(() => expect(window.findTaskById(103)?.status).toBe('IN_REVIEW'));
    // Verify submission notes are stored on the task (AM can see them when opening the task detail)
    expect(window.findTaskById(101)?.submissionNotes).toBe('Initial hero design ready for review');
    window.reviewChangesModal(103);
    document.getElementById('rc-notes').value = 'Adjust contrast on headline';
    expect(await window.confirmReviewChanges(103)).toBe(true);

    // Graphic Designer sees clear Changes Requested status & feedback on task card/row and when opening task
    await bootAs(userMostafa);
    await waitFor(() => expect(window.findTaskById(101)?.status).toBe('NEEDS_CHANGES'));
    window.go('tasks');
    window.S.tv = 'cards';
    window.view(false);
    const cardHtml = document.querySelector('[data-task-card="101"]')?.textContent || '';
    expect(cardHtml).toContain('Changes Requested');
    expect(cardHtml).toContain('Action required');
    expect(cardHtml).toContain('Adjust contrast on headline');

    window.tdet(101);
    const detailHtml = document.getElementById('view')?.textContent || '';
    expect(detailHtml).toContain('Changes Requested');
    expect(detailHtml).toContain('Action required');
    expect(detailHtml).toContain('Adjust contrast on headline');

    // Inline editor is immediately open inside task details so employee can edit Work Link & Notes
    expect(document.querySelector('[data-task-revision-editor="101"]')).toBeTruthy();
    expect(document.getElementById('td-url').value).toBe('https://www.figma.com/file/mostafa-design-v1');
    expect(document.getElementById('td-notes').value).toBe('Initial hero design ready for review');

    document.getElementById('td-url').value = 'https://www.figma.com/file/mostafa-design-v2';
    document.getElementById('td-notes').value = 'Updated contrast on headline';
    expect(await window.submitTaskDetailEdit(101, true)).toBe(true);
    expect(window.findTaskById(101).status).toBe('SUBMITTED');
    expect(window.findTaskById(101).workLink).toBe('https://www.figma.com/file/mostafa-design-v2');
    expect(window.findTaskById(101).submissionNotes).toBe('Updated contrast on headline');
    expect(window.findTaskById(103).status).toBe('IN_REVIEW');
  });

  it('Resume button on NEEDS_CHANGES task opens modal with feedback, updates Work Link & Notes via Save & Resume, and resubmits for AM approval', async () => {
    await bootAs(userAhmed);
    await waitFor(() => expect(window.TK.some((t) => t.id === 101)).toBe(true));

    // Initial submit
    window.submitTaskModal(101);
    document.getElementById('st-url').value = 'https://example.com/v1';
    document.getElementById('st-notes').value = 'Initial draft';
    expect(await window.confirmSubmitTask(101)).toBe(true);

    // AM Sara requests changes
    window.logout();
    await bootAs(userSara);
    await waitFor(() => expect(window.S.role).toBe('am'));
    expect(await window.submitTaskReviewDecision(103, 'NEEDS_CHANGES', 'Change background color')).toBe(true);
    expect(window.findTaskById(101).status).toBe('NEEDS_CHANGES');

    // Ahmed sees Resume button in My Work and opens Resume modal
    window.logout();
    await bootAs(userAhmed);
    await waitFor(() => expect(window.findTaskById(101).status).toBe('NEEDS_CHANGES'));
    window.go('tasks');
    window.view(false);
    const row101 = document.querySelector('tr[data-task-row="101"]');
    expect(row101?.innerHTML).toContain('Resume');
    expect(row101?.innerHTML).toContain('resumeTaskModal(101)');

    expect(window.resumeTaskModal(101)).toBe(true);
    const dlg = document.querySelector('.ov .dlg');
    expect(dlg?.textContent).toContain('Change background color');
    expect(document.getElementById('st-url').value).toBe('https://example.com/v1');
    expect(document.getElementById('st-notes').value).toBe('Initial draft');

    // Update link and notes and click Save & Resume
    document.getElementById('st-url').value = 'https://example.com/v2-wip';
    document.getElementById('st-notes').value = 'Updated background color';
    expect(await window.saveTaskWorkUpdate(101, true)).toBe(true);
    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/101/attach' && c.body.submissionUrl === 'https://example.com/v2-wip')).toBe(true);
    expect(apiCalls.some((c) => c.method === 'PATCH' && c.path === '/tasks/101/status' && c.body.status === 'IN_PROGRESS')).toBe(true);
    expect(window.findTaskById(101).status).toBe('IN_PROGRESS');
    expect(window.findTaskById(101).workLink).toBe('https://example.com/v2-wip');
    expect(window.findTaskById(101).submissionNotes).toBe('Updated background color');

    // Resubmit for review -> AM approves
    window.submitTaskModal(101);
    document.getElementById('st-url').value = 'https://example.com/v2-final';
    document.getElementById('st-notes').value = 'Ready for final check';
    expect(await window.confirmSubmitTask(101)).toBe(true);
    expect(window.findTaskById(101).status).toBe('SUBMITTED');
    expect(window.findTaskById(103).status).toBe('IN_REVIEW');
  });
});
