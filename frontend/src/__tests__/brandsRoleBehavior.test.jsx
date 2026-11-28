import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, waitFor, cleanup } from '@testing-library/react';
import React from 'react';
import App from '../App.jsx';

function makeFetchMock({ roleName, userId, fullName, brandsResponse, platformsResponse = [] }) {
  return vi.fn(async (url, opts = {}) => {
    const path = String(url).replace(/^\/api\/v1/, '');
    const method = (opts.method || 'GET').toUpperCase();

    if (path === '/auth/login' && method === 'POST') {
      return {
        ok: true,
        status: 200,
        json: async () => ({
          success: true,
          data: {
            accessToken: 'tok-' + roleName,
            refreshToken: 'ref-' + roleName,
            user: { id: userId, fullName, email: `${roleName.toLowerCase()}@orvia.test`, role: { name: roleName }, isActive: true },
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
          data: { id: userId, fullName, email: `${roleName.toLowerCase()}@orvia.test`, role: { name: roleName }, isActive: true },
        }),
      };
    }
    if (path === '/brands') {
      if (brandsResponse === 403) {
        return { ok: false, status: 403, json: async () => ({ success: false, message: 'Forbidden' }) };
      }
      return { ok: true, status: 200, json: async () => ({ success: true, data: { brands: brandsResponse, total: brandsResponse.length } }) };
    }
    if (path.startsWith('/platform-accounts')) {
      return { ok: true, status: 200, json: async () => ({ success: true, data: { accounts: platformsResponse, total: platformsResponse.length } }) };
    }
    if (path === '/teams') {
      return { ok: true, status: 200, json: async () => ({ success: true, data: { teams: [{ id: 1, name: 'Team Alpha' }, { id: 2, name: 'Team Beta' }] } }) };
    }
    return { ok: true, status: 200, json: async () => ({ success: true, data: [] }) };
  });
}

async function bootAndLogin(email) {
  render(React.createElement(App));
  const mountedScript = document.getElementById('orvia-agency-script');
  if (mountedScript) {
    new Function(mountedScript.textContent)();
  }
  document.querySelector('[data-f="email"]').value = email;
  document.querySelector('[data-f="password"]').value = 'Password123!';
  await window.doLogin();
}

describe('Brands page role-based visibility and filters', () => {
  beforeEach(() => {
    cleanup();
    sessionStorage.clear();
    localStorage.clear();
    document.body.innerHTML = '';
    const oldScript = document.getElementById('orvia-agency-script');
    if (oldScript) oldScript.remove();
  });

  it('ADMIN sees all brands + Status filter + Team filter', async () => {
    global.fetch = makeFetchMock({
      roleName: 'ADMIN',
      userId: 1,
      fullName: 'Admin User',
      brandsResponse: [
        { id: 101, name: 'Brand A', industry: 'Tech', status: 'active', accountManagerId: 2, accountManager: { id: 2, fullName: 'Ahmed' }, team: { id: 1, name: 'Team Alpha' } },
        { id: 102, name: 'Brand B', industry: 'Retail', status: 'paused', accountManagerId: 3, accountManager: { id: 3, fullName: 'Sara' }, team: { id: 2, name: 'Team Beta' } },
      ],
    });

    await bootAndLogin('admin@orvia.test');
    await waitFor(() => expect(window.D.brands.rows.length).toBe(2));

    window.go('brands');
    window.view(false);

    const viewEl = document.getElementById('view');
    expect(viewEl.innerHTML).toContain('Brand A');
    expect(viewEl.innerHTML).toContain('Brand B');
    expect(viewEl.querySelector('select[aria-label="Filter brands by status"]')).toBeTruthy();
    expect(viewEl.querySelector('select[aria-label="Filter brands by team"]')).toBeTruthy();
  });

  it('ACCOUNT_MANAGER sees ONLY their managed brands and no unrelated brands (rows & cards)', async () => {
    global.fetch = makeFetchMock({
      roleName: 'ACCOUNT_MANAGER',
      userId: 2,
      fullName: 'Ahmed',
      brandsResponse: [
        { id: 101, name: 'Brand A', industry: 'Tech', status: 'active', accountManagerId: 2, accountManager: { id: 2, fullName: 'Ahmed' }, team: { id: 1, name: 'Team Alpha' } },
        { id: 102, name: 'Brand B', industry: 'Retail', status: 'active', accountManagerId: 2, accountManager: { id: 2, fullName: 'Ahmed' }, team: { id: 1, name: 'Team Alpha' } },
        // Even if an unrelated brand were ever present, AM must not see it
        { id: 103, name: 'Brand Unrelated', industry: 'Food', status: 'active', accountManagerId: 99, accountManager: { id: 99, fullName: 'Other AM' }, team: { id: 2, name: 'Team Beta' } },
      ],
    });

    await bootAndLogin('account_manager@orvia.test');
    await waitFor(() => expect(window.S.currentUserId).toBe(2));
    await waitFor(() => expect(window.D.brands.rows.some((b) => b.name === 'Brand A')).toBe(true));

    window.go('brands');
    window.S.bv = 'rows';
    window.view(false);

    let viewEl = document.getElementById('view');
    expect(viewEl.innerHTML).toContain('Brand A');
    expect(viewEl.innerHTML).toContain('Brand B');
    expect(viewEl.innerHTML).not.toContain('Brand Unrelated');
    expect(viewEl.querySelector('select[aria-label="Filter brands by status"]')).toBeNull();
    expect(viewEl.querySelector('select[aria-label="Filter brands by team"]')).toBeNull();

    // Cards view must also enforce the same scoping
    window.S.bv = 'cards';
    window.view(false);
    viewEl = document.getElementById('view');
    expect(viewEl.innerHTML).toContain('Brand A');
    expect(viewEl.innerHTML).not.toContain('Brand Unrelated');
  });

  it('CONTENT_CREATOR sees available brands with NO Status filter and NO Team filter', async () => {
    global.fetch = makeFetchMock({
      roleName: 'CONTENT_CREATOR',
      userId: 10,
      fullName: 'Lina Creator',
      brandsResponse: 403,
      platformsResponse: [
        { id: 501, brandId: 123, platform: 'INSTAGRAM', accountName: '@menna.ig', isActive: true, brand: { id: 123, name: 'menna' } },
      ],
    });

    await bootAndLogin('content_creator@orvia.test');
    await waitFor(() => expect(window.D.brands.rows.some((b) => b.name === 'menna')).toBe(true));

    window.go('brands');
    window.view(false);

    const viewEl = document.getElementById('view');
    expect(viewEl.innerHTML).toContain('menna');
    expect(viewEl.querySelector('select[aria-label="Filter brands by status"]')).toBeNull();
    expect(viewEl.querySelector('select[aria-label="Filter brands by team"]')).toBeNull();
  });

  it('EMPLOYEE sees available brands with NO Status filter and NO Team filter', async () => {
    global.fetch = makeFetchMock({
      roleName: 'CREATIVE',
      userId: 20,
      fullName: 'Karim Designer',
      brandsResponse: [
        { id: 201, name: 'Team Brand X', industry: 'Beauty', status: 'active', accountManagerId: 2, accountManager: { id: 2, fullName: 'Ahmed' }, team: { id: 1, name: 'Team Alpha' } },
      ],
    });

    await bootAndLogin('creative@orvia.test');
    await waitFor(() => expect(window.D.brands.rows.some((b) => b.name === 'Team Brand X')).toBe(true));

    // Directly render listPage('brands') for employee role
    window.S.page = 'brands';
    window.S.brand = null;
    window.S.sub = null;
    window.view(false);

    const html = window.listPage ? window.listPage('brands') : document.getElementById('view').innerHTML;
    const container = document.createElement('div');
    container.innerHTML = html;
    expect(container.querySelector('select[aria-label="Filter brands by status"]')).toBeNull();
    expect(container.querySelector('select[aria-label="Filter brands by team"]')).toBeNull();
  });
});
