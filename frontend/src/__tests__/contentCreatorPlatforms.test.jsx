import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, waitFor } from '@testing-library/react';
import React from 'react';
import App from '../App.jsx';

describe('CONTENT_CREATOR End-to-End Platform -> Plan -> Content Item flow & Data Isolation', () => {
  const apiCalls = [];
  let dbAccounts = [];
  let dbPlans = [];
  let dbCampaigns = [];
  let dbItems = [];
  let nextCampId = 802;
  let nextItemId = 902;

  beforeEach(() => {
    apiCalls.length = 0;
    nextCampId = 802;
    nextItemId = 902;
    sessionStorage.clear();
    localStorage.clear();
    document.body.innerHTML = '';

    dbAccounts = [
      { id: 501, brandId: 123, platform: 'INSTAGRAM', accountName: '@menna.ig', accountUrl: 'https://instagram.com/menna', isActive: true, brand: { id: 123, name: 'menna' } },
    ];
    dbPlans = [
      { id: 701, brandId: 123, platformAccountId: 501, title: 'Nov Plan', year: 2026, month: 11, monthlyGoals: 'Grow reach', notes: 'Focus reels', status: 'DRAFT', brand: { id: 123, name: 'menna' }, platformAccount: { id: 501, platform: 'INSTAGRAM', accountName: '@menna.ig', isActive: true } },
    ];
    dbCampaigns = [
      { id: 801, contentPlanId: 701, name: 'Existing Nov Campaign', objective: 'Boost saves', startDate: '2026-11-05T00:00:00.000Z', endDate: '2026-11-25T00:00:00.000Z' },
    ];
    dbItems = [
      { id: 901, contentPlanId: 701, campaignId: null, title: 'Launch Reel', type: 'REEL', scheduledDate: '2026-11-15T00:00:00.000Z', reference: null, toneOfVoice: 'Energetic', caption: 'Hello', notes: 'Note 1', clientReviewStatus: 'NOT_READY', publishStatus: 'NOT_PUBLISHED' },
    ];

    global.fetch = vi.fn(async (url, opts = {}) => {
      const path = String(url).replace(/^\/api\/v1/, '');
      const method = (opts.method || 'GET').toUpperCase();
      const body = opts.body ? JSON.parse(opts.body) : null;
      apiCalls.push({ method, path, body, headers: opts.headers || {} });

      if (path === '/auth/login' && method === 'POST') {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: {
              accessToken: 'cc-token',
              refreshToken: 'cc-refresh',
              user: { id: 10, fullName: 'Lina Creator', email: 'cc@orvia.test', role: { name: 'CONTENT_CREATOR' }, isActive: true },
            },
          }),
        };
      }
      if (path === '/auth/me') {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: { id: 10, fullName: 'Lina Creator', email: 'cc@orvia.test', role: { name: 'CONTENT_CREATOR' }, isActive: true },
          }),
        };
      }
      if (path === '/brands') {
        return {
          ok: true,
          status: 200,
          json: async () => ({
            success: true,
            data: {
              brands: [{ id: 123, name: 'menna', industry: 'Fashion', status: 'active' }],
              total: 1,
            },
          }),
        };
      }
      if (path.startsWith('/platform-accounts') && method === 'GET') {
        const u = new URL('http://localhost' + path);
        const bId = u.searchParams.get('brandId');
        const list = bId ? dbAccounts.filter((a) => Number(a.brandId) === Number(bId)) : dbAccounts;
        return {
          ok: true,
          status: 200,
          json: async () => ({ success: true, data: { accounts: list, total: list.length } }),
        };
      }
      if (path === '/platform-accounts' && method === 'POST') {
        const created = { id: 502, ...body, isActive: true, brand: { id: 123, name: 'menna' } };
        dbAccounts.unshift(created);
        return {
          ok: true,
          status: 201,
          json: async () => ({ success: true, data: created }),
        };
      }
      if (path.startsWith('/content-plans') && method === 'GET') {
        const u = new URL('http://localhost' + path);
        const bId = u.searchParams.get('brandId');
        const pId = u.searchParams.get('platformAccountId');
        let list = dbPlans;
        if (bId) list = list.filter((p) => Number(p.brandId) === Number(bId));
        if (pId) list = list.filter((p) => Number(p.platformAccountId) === Number(pId));
        return {
          ok: true,
          status: 200,
          json: async () => ({ success: true, data: { plans: list, total: list.length } }),
        };
      }
      if (path === '/content-plans' && method === 'POST') {
        const created = { id: 702, ...body, status: 'DRAFT' };
        dbPlans.unshift(created);
        return {
          ok: true,
          status: 201,
          json: async () => ({ success: true, data: created }),
        };
      }
      if (path.startsWith('/campaigns') && method === 'GET') {
        const u = new URL('http://localhost' + path);
        const cpId = u.searchParams.get('contentPlanId');
        const list = cpId ? dbCampaigns.filter((c) => Number(c.contentPlanId) === Number(cpId)) : dbCampaigns;
        return {
          ok: true,
          status: 200,
          json: async () => ({ success: true, data: { campaigns: list, total: list.length } }),
        };
      }
      if (path === '/campaigns' && method === 'POST') {
        const created = {
          id: nextCampId++,
          ...body,
          startDate: `${body.startDate}T00:00:00.000Z`,
          endDate: `${body.endDate}T00:00:00.000Z`,
        };
        dbCampaigns.push(created);
        return {
          ok: true,
          status: 201,
          json: async () => ({ success: true, data: created }),
        };
      }
      if (path.startsWith('/content-items') && method === 'GET') {
        const u = new URL('http://localhost' + path);
        const cpId = u.searchParams.get('contentPlanId');
        const list = cpId ? dbItems.filter((i) => Number(i.contentPlanId) === Number(cpId)) : dbItems;
        return {
          ok: true,
          status: 200,
          json: async () => ({ success: true, data: { items: list, total: list.length } }),
        };
      }
      if (path === '/content-items' && method === 'POST') {
        const camp = body.campaignId ? dbCampaigns.find((c) => Number(c.id) === Number(body.campaignId)) : null;
        const created = {
          id: nextItemId++,
          ...body,
          campaign: camp ? { id: camp.id, name: camp.name } : null,
          scheduledDate: `${body.scheduledDate}T00:00:00.000Z`,
          clientReviewStatus: 'NOT_READY',
          publishStatus: 'NOT_PUBLISHED',
        };
        dbItems.push(created);
        return {
          ok: true,
          status: 201,
          json: async () => ({ success: true, data: created }),
        };
      }
      if (path.startsWith('/content-items/') && method === 'PATCH') {
        const id = Number(path.split('/')[2]);
        const idx = dbItems.findIndex((i) => Number(i.id) === id);
        dbItems[idx] = {
          ...dbItems[idx],
          ...body,
          scheduledDate: body.scheduledDate ? `${body.scheduledDate}T00:00:00.000Z` : dbItems[idx].scheduledDate,
        };
        return {
          ok: true,
          status: 200,
          json: async () => ({ success: true, data: dbItems[idx] }),
        };
      }
      if (path.startsWith('/content-items/') && method === 'DELETE') {
        const id = Number(path.split('/')[2]);
        const idx = dbItems.findIndex((i) => Number(i.id) === id);
        const [removed] = dbItems.splice(idx, 1);
        return {
          ok: true,
          status: 200,
          json: async () => ({ success: true, data: removed }),
        };
      }
      return { ok: true, status: 200, json: async () => ({ success: true, data: [] }) };
    });
  });

  it('completes the full CONTENT_CREATOR flow: Login -> Brand -> Add Platform -> Create Monthly Plan -> Add/Edit/Delete Content Item with strict isolation', async () => {
    render(React.createElement(App));
    const mountedScript = document.getElementById('orvia-agency-script');
    if (mountedScript) {
      new Function(mountedScript.textContent)();
    }

    // 1. Login as CONTENT_CREATOR
    document.querySelector('[data-f="email"]').value = 'cc@orvia.test';
    document.querySelector('[data-f="password"]').value = 'Password123!';
    await window.doLogin();

    await waitFor(() => {
      expect(window.S.role).toBe('cc');
      expect(window.D.brands.rows.some((b) => b.name === 'menna' && b._id === 123)).toBe(true);
    });

    // 2–4. Open Brand "menna" -> Social Media Platforms
    window.S.page = 'brands';
    window.S.brand = 'menna';
    window.S.sub = 'platforms';
    window.view(false);

    // 5. Verify + Add Platform is visible and Instagram plan/item loaded
    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).toContain('Instagram');
      expect(html).toContain('+ Add Platform');
      expect(html).toContain('Nov Plan');
      expect(html).toContain('Launch Reel');
    });

    // 6–9. Add a Platform (TikTok) -> POST /api/platform-accounts -> auto-selects 502
    window.openAddPlatformModal();
    document.querySelector('#pm-preset').value = 'TIKTOK';
    document.querySelector('#pm-name').value = '@menna.tt';
    document.querySelector('#pm-url').value = 'https://tiktok.com/@menna';
    await window.submitPlatformModal(null);

    const postPlat = apiCalls.find((c) => c.method === 'POST' && c.path === '/platform-accounts');
    expect(postPlat.body).toEqual({
      brandId: 123,
      platform: 'TIKTOK',
      accountName: '@menna.tt',
      accountUrl: 'https://tiktok.com/@menna',
    });

    await waitFor(() => {
      expect(window.PLAT_UI.selectedAccountId).toBe(502);
      // Data isolation: Instagram's Nov Plan must NOT appear under TikTok (502)
      expect(document.getElementById('view').innerHTML).toContain('No monthly content plans yet');
      expect(document.getElementById('view').innerHTML).not.toContain('Nov Plan');
    });

    // 11–13. Create a Monthly Content Plan under TikTok (502)
    window.openCreateMonthlyPlanModal();
    document.querySelector('#mp-title').value = 'Dec TikTok Plan';
    document.querySelector('#mp-month').value = '12';
    document.querySelector('#mp-year').value = '2026';
    document.querySelector('#mp-goals').value = 'Viral holiday clips';
    document.querySelector('#mp-notes').value = 'Post daily';
    await window.submitMonthlyPlanModal(null);

    const postPlan = apiCalls.find((c) => c.method === 'POST' && c.path === '/content-plans');
    expect(postPlan.body).toEqual({
      brandId: 123,
      platformAccountId: 502,
      title: 'Dec TikTok Plan',
      year: 2026,
      month: 12,
      monthlyGoals: 'Viral holiday clips',
      notes: 'Post daily',
    });

    await waitFor(() => {
      expect(document.getElementById('view').innerHTML).toContain('Dec TikTok Plan');
      expect(document.getElementById('view').innerHTML).toContain('No content items in this monthly plan yet.');
    });

    // 15–21. Add Content Item under plan 702
    window.openContentItemModal(702);
    document.querySelector('#ci-title').value = 'Holiday Story';
    document.querySelector('#ci-type').value = 'STORY';
    document.querySelector('#ci-date').value = '2026-12-20';
    document.querySelector('#ci-ref').value = 'https://example.com/ref';
    document.querySelector('#ci-tov').value = 'Playful';
    document.querySelector('#ci-caption').value = 'Swipe up!';
    document.querySelector('#ci-notes').value = 'Use brand sticker';
    await window.submitContentItemModal(702, null);

    const postItem = apiCalls.find((c) => c.method === 'POST' && c.path === '/content-items');
    expect(postItem.body).toEqual({
      contentPlanId: 702,
      campaignId: null,
      scheduledDate: '2026-12-20',
      type: 'STORY',
      title: 'Holiday Story',
      reference: 'https://example.com/ref',
      toneOfVoice: 'Playful',
      caption: 'Swipe up!',
      notes: 'Use brand sticker',
    });
    expect(postItem.body).not.toHaveProperty('materialUrl');

    await waitFor(() => {
      expect(document.getElementById('view').innerHTML).toContain('Holiday Story');
    });

    // 22–23. Refresh and verify item persists
    window.PLAT_UI.accountsLoaded = false;
    window.view(false);
    await waitFor(() => {
      expect(document.getElementById('view').innerHTML).toContain('Holiday Story');
    });

    // 24–27. Edit item 902 -> PATCH /api/content-items/902 -> Refresh & verify
    window.openContentItemModal(702, 902);
    document.querySelector('#ci-title').value = 'Holiday Story Updated';
    document.querySelector('#ci-mat').value = 'https://drive.google.com/file/1';
    await window.submitContentItemModal(702, 902);

    const patchItem = apiCalls.find((c) => c.method === 'PATCH' && c.path === '/content-items/902');
    expect(patchItem).toBeTruthy();
    expect(patchItem.body.title).toBe('Holiday Story Updated');
    expect(patchItem.body.materialUrl).toBe('https://drive.google.com/file/1');

    window.PLAT_UI.accountsLoaded = false;
    window.view(false);
    await waitFor(() => {
      expect(document.getElementById('view').innerHTML).toContain('Holiday Story Updated');
    });

    // Data isolation check: switching to Instagram (501) shows Nov Plan / Launch Reel, NOT Dec TikTok Plan / Holiday Story Updated
    window.selectPlatformAccount(501);
    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).toContain('Nov Plan');
      expect(html).toContain('Launch Reel');
      expect(html).not.toContain('Dec TikTok Plan');
      expect(html).not.toContain('Holiday Story Updated');
    });

    // Switch back to TikTok (502) and 28–31. Delete item 902 -> DELETE /api/content-items/902 -> Refresh & verify gone
    window.selectPlatformAccount(502);
    await waitFor(() => expect(document.getElementById('view').innerHTML).toContain('Holiday Story Updated'));

    window.confirmDeleteContentItem(702, 902);
    await window.doDeleteContentItem(702, 902);

    const delCall = apiCalls.find((c) => c.method === 'DELETE' && c.path === '/content-items/902');
    expect(delCall).toBeTruthy();

    window.PLAT_UI.accountsLoaded = false;
    window.view(false);
    await waitFor(() => {
      expect(document.getElementById('view').innerHTML).not.toContain('Holiday Story Updated');
      expect(document.getElementById('view').innerHTML).toContain('No content items in this monthly plan yet.');
    });
  });

  it('syncs existing and newly created campaigns into Content Item dropdown and links items to the selected campaign', async () => {
    render(React.createElement(App));
    const mountedScript = document.getElementById('orvia-agency-script');
    if (mountedScript) {
      new Function(mountedScript.textContent)();
    }

    // Login as CONTENT_CREATOR
    document.querySelector('[data-f="email"]').value = 'cc@orvia.test';
    document.querySelector('[data-f="password"]').value = 'Password123!';
    await window.doLogin();

    await waitFor(() => {
      expect(window.S.role).toBe('cc');
      expect(window.PLANS.some((p) => Number(p.id) === 701)).toBe(true);
    });

    // Open Brand "menna" -> Social Media Platforms (Instagram / plan 701)
    window.S.page = 'brands';
    window.S.brand = 'menna';
    window.S.sub = 'platforms';
    window.view(false);

    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).toContain('Nov Plan');
      expect(html).toContain('Existing Nov Campaign');
    });

    // 1. Add a content item to the EXISTING campaign (801)
    window.openContentItemModal(701);
    const campSel1 = document.querySelector('#ci-campaign');
    expect(campSel1).toBeTruthy();
    expect([...campSel1.options].some((o) => o.value === '801' && o.textContent.includes('Existing Nov Campaign'))).toBe(true);

    document.querySelector('#ci-title').value = 'Existing Campaign Post';
    document.querySelector('#ci-type').value = 'POST';
    campSel1.value = '801';
    window.onContentItemCampaignChange(701, '801');
    // Date should auto-clamp inside 2026-11-05 .. 2026-11-25
    expect(document.querySelector('#ci-date').value).toBe('2026-11-05');
    await window.submitContentItemModal(701, null);

    const postExisting = apiCalls.find((c) => c.method === 'POST' && c.path === '/content-items' && c.body.title === 'Existing Campaign Post');
    expect(postExisting).toBeTruthy();
    expect(postExisting.body.campaignId).toBe(801);

    // Verify item shows under Existing Nov Campaign in planDet & campDet
    window.openD({ t: 'plan', id: 701 });
    await waitFor(() => {
      const html = document.getElementById('view').innerHTML;
      expect(html).toContain('Existing Nov Campaign');
      expect(html).toContain('Existing Campaign Post');
    });
    const planObj = window.PLANS.find((p) => Number(p.id) === 701);
    const existingCampIdx = planObj.campaigns.findIndex((c) => Number(c.id) === 801);
    expect(existingCampIdx).toBeGreaterThanOrEqual(0);
    window.openD({ t: 'camp', p: 701, n: existingCampIdx });
    expect(document.getElementById('view').innerHTML).toContain('Existing Campaign Post');

    // 2. Create a NEW campaign ("Winter Launch") and verify it appears in the dropdown immediately
    window.openD({ t: 'plan', id: 701 });
    window.newCamp(701);
    document.querySelector('[data-f="title"]').value = 'Winter Launch';
    document.querySelector('[data-f="objective"]').value = 'Drive holiday conversions';
    document.querySelector('[data-f="startDate"]').value = '2026-11-10';
    document.querySelector('[data-f="endDate"]').value = '2026-11-20';
    window.askOk();

    await waitFor(() => {
      const postCamp = apiCalls.find((c) => c.method === 'POST' && c.path === '/campaigns');
      expect(postCamp).toBeTruthy();
      expect(postCamp.body).toEqual({
        contentPlanId: 701,
        name: 'Winter Launch',
        objective: 'Drive holiday conversions',
        startDate: '2026-11-10',
        endDate: '2026-11-20',
      });
      expect(window.PLAT_UI.campaignsByPlanId[701].some((c) => Number(c.id) === 802 && c.name === 'Winter Launch')).toBe(true);
    });

    // Open Add Content Item modal -> new campaign must appear in #ci-campaign options
    window.openContentItemModal(701);
    const campSel2 = document.querySelector('#ci-campaign');
    expect([...campSel2.options].some((o) => o.value === '802' && o.textContent.includes('Winter Launch'))).toBe(true);

    document.querySelector('#ci-title').value = 'Winter Launch Reel';
    document.querySelector('#ci-type').value = 'REEL';
    campSel2.value = '802';
    window.onContentItemCampaignChange(701, '802');
    expect(document.querySelector('#ci-date').value).toBe('2026-11-10');
    await window.submitContentItemModal(701, null);

    const postNewCampItem = apiCalls.find((c) => c.method === 'POST' && c.path === '/content-items' && c.body.title === 'Winter Launch Reel');
    expect(postNewCampItem).toBeTruthy();
    expect(postNewCampItem.body.campaignId).toBe(802);

    // Verify Winter Launch Reel appears inside Winter Launch campaign detail
    const updatedPlan = window.PLANS.find((p) => Number(p.id) === 701);
    const newCampIdx = updatedPlan.campaigns.findIndex((c) => Number(c.id) === 802);
    expect(newCampIdx).toBeGreaterThanOrEqual(0);
    window.openD({ t: 'camp', p: 701, n: newCampIdx });
    expect(document.getElementById('view').innerHTML).toContain('Winter Launch');
    expect(document.getElementById('view').innerHTML).toContain('Winter Launch Reel');

    // 3. Clicking + Item inside a campaign (newItem with preselected campaign name) pre-selects it
    window.newItem(701, 'Winter Launch');
    expect(document.querySelector('#ci-campaign').value).toBe('802');
    expect(document.querySelector('#ci-date').value).toBe('2026-11-10');
    window.closeM();
  });
});
