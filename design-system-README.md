/* ============================================================
   GATE V7 - Notifications Bell Widget
   Drop-in UI for admin panels (org & superadmin).
   - Polls /api/notifications.php every 45s
   - Renders bell icon + badge + dropdown
   - Click on notif: marks read + opens link
   - Mark-all-read button
   Requires: animate.css + gate-animations.css already loaded.
   ============================================================ */
(function () {
  'use strict';

  if (window.GateNotifications) return; // singleton

  const API_BASE = '/api/notifications.php';
  const POLL_INTERVAL_MS = 45000;

  function getToken() {
    return localStorage.getItem('session_token') ||
           sessionStorage.getItem('session_token') ||
           '';
  }

  function authHeaders() {
    const h = { 'Content-Type': 'application/json' };
    const t = getToken();
    if (t) h['X-Session-Token'] = t;
    return h;
  }

  function fmtTimeAgo(iso) {
    if (!iso) return '';
    const d = new Date(iso.replace(' ', 'T'));
    if (isNaN(d)) return iso;
    const sec = Math.floor((Date.now() - d.getTime()) / 1000);
    if (sec < 60) return "à l'instant";
    if (sec < 3600) return Math.floor(sec / 60) + ' min';
    if (sec < 86400) return Math.floor(sec / 3600) + ' h';
    if (sec < 86400 * 7) return Math.floor(sec / 86400) + ' j';
    return d.toLocaleDateString('fr-FR');
  }

  function levelColor(level) {
    return ({
      info: 'var(--brand, #a855f7)',
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
    })[level] || 'var(--brand, #a855f7)';
  }

  // === STYLES ===
  const css = `
.gate-bell { position: relative; display: inline-flex; }
.gate-bell-btn {
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  color: var(--text-primary, #fff);
  width: 40px; height: 40px;
  border-radius: 12px;
  display: inline-flex; align-items: center; justify-content: center;
  cursor: pointer; font-size: 1.15rem;
  transition: all .25s ease;
  position: relative;
}
.gate-bell-btn:hover {
  background: rgba(168, 85, 247, 0.15);
  border-color: rgba(168, 85, 247, 0.4);
  transform: translateY(-1px);
}
.gate-bell-badge {
  position: absolute;
  top: -4px; right: -4px;
  min-width: 20px; height: 20px;
  padding: 0 6px;
  border-radius: 10px;
  background: linear-gradient(135deg, #ef4444, #ec4899);
  color: white; font-size: .68rem; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center;
  box-shadow: 0 0 0 2px var(--bg-primary, #0a0a0f);
  animation: gateBellPulse 2s infinite;
}
@keyframes gateBellPulse {
  0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.12); }
}
.gate-bell-dropdown {
  position: absolute;
  top: calc(100% + 12px); right: 0;
  width: 380px; max-width: calc(100vw - 24px);
  max-height: 520px;
  background: rgba(20, 18, 32, 0.95);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(168, 85, 247, 0.25);
  border-radius: 16px;
  box-shadow: 0 24px 60px -12px rgba(0,0,0,0.6),
              0 0 0 1px rgba(168, 85, 247, 0.1);
  display: none;
  flex-direction: column;
  overflow: hidden;
  z-index: 9999;
}
.gate-bell-dropdown.open { display: flex; }
.gate-bell-header {
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  display: flex; align-items: center; justify-content: space-between;
  gap: 12px;
}
.gate-bell-title { font-weight: 700; font-size: .95rem; color: var(--text-primary, #fff); }
.gate-bell-mark-all {
  background: none; border: none; color: var(--brand, #a855f7);
  font-size: .8rem; cursor: pointer; padding: 4px 8px; border-radius: 6px;
  transition: background .2s ease;
}
.gate-bell-mark-all:hover { background: rgba(168, 85, 247, 0.12); }
.gate-bell-list {
  flex: 1; overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(168, 85, 247, 0.4) transparent;
}
.gate-bell-list::-webkit-scrollbar { width: 6px; }
.gate-bell-list::-webkit-scrollbar-thumb {
  background: rgba(168, 85, 247, 0.4); border-radius: 3px;
}
.gate-notif {
  display: grid;
  grid-template-columns: 32px 1fr auto;
  gap: 10px;
  padding: 12px 16px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  cursor: pointer;
  transition: background .2s ease;
  position: relative;
}
.gate-notif:hover { background: rgba(168, 85, 247, 0.08); }
.gate-notif.unread::before {
  content: ''; position: absolute; left: 6px; top: 50%;
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--brand, #a855f7); transform: translateY(-50%);
  box-shadow: 0 0 8px rgba(168, 85, 247, 0.7);
}
.gate-notif-icon {
  width: 32px; height: 32px;
  border-radius: 10px;
  display: inline-flex; align-items: center; justify-content: center;
  font-size: 1rem;
  background: rgba(168, 85, 247, 0.15);
  border: 1px solid rgba(168, 85, 247, 0.25);
}
.gate-notif-body { min-width: 0; }
.gate-notif-title {
  font-size: .87rem; font-weight: 600;
  color: var(--text-primary, #fff);
  margin-bottom: 2px;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.gate-notif-msg {
  font-size: .78rem;
  color: var(--text-secondary, rgba(255,255,255,0.6));
  line-height: 1.35;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden;
}
.gate-notif-time {
  font-size: .68rem;
  color: var(--text-muted, rgba(255,255,255,0.4));
  white-space: nowrap;
}
.gate-bell-empty {
  padding: 32px 16px; text-align: center;
  color: var(--text-muted, rgba(255,255,255,0.4));
  font-size: .85rem;
}
.gate-bell-footer {
  padding: 10px 16px;
  border-top: 1px solid rgba(255,255,255,0.06);
  text-align: center;
}
.gate-bell-footer a {
  color: var(--brand, #a855f7);
  text-decoration: none; font-size: .8rem; font-weight: 500;
}
.gate-bell-footer a:hover { text-decoration: underline; }
@media (max-width: 540px) {
  .gate-bell-dropdown {
    position: fixed;
    top: 64px; right: 12px; left: 12px;
    width: auto;
  }
}
`;

  function injectStyles() {
    if (document.getElementById('gate-notif-styles')) return;
    const style = document.createElement('style');
    style.id = 'gate-notif-styles';
    style.textContent = css;
    document.head.appendChild(style);
  }

  // === API ===
  async function apiList(unread = false) {
    const url = `${API_BASE}?action=list&limit=15${unread ? '&unread=1' : ''}`;
    const r = await fetch(url, { credentials: 'include', headers: authHeaders() });
    if (!r.ok) throw new Error('list failed: ' + r.status);
    return (await r.json()).notifications || [];
  }

  async function apiCountUnread() {
    const r = await fetch(`${API_BASE}?action=count_unread`, { credentials: 'include', headers: authHeaders() });
    if (!r.ok) return 0;
    return (await r.json()).count || 0;
  }

  async function apiMarkRead(id) {
    return fetch(`${API_BASE}?action=mark_read`, {
      method: 'POST',
      credentials: 'include',
      headers: authHeaders(),
      body: JSON.stringify({ id }),
    });
  }

  async function apiMarkAllRead() {
    return fetch(`${API_BASE}?action=mark_all_read`, {
      method: 'POST',
      credentials: 'include',
      headers: authHeaders(),
    });
  }

  // === RENDERING ===
  function renderItem(n) {
    const unread = !n.is_read;
    const icon = n.icon || '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
    const time = fmtTimeAgo(n.created_at);
    const safeTitle = (n.title || '').replace(/</g, '&lt;');
    const safeMsg = (n.message || '').replace(/</g, '&lt;');
    return `
      <div class="gate-notif ${unread ? 'unread' : ''}"
           data-id="${n.notification_id}"
           data-link="${n.link || ''}"
           style="border-left:3px solid ${levelColor(n.level)}">
        <div class="gate-notif-icon">${icon}</div>
        <div class="gate-notif-body">
          <div class="gate-notif-title">${safeTitle}</div>
          ${safeMsg ? `<div class="gate-notif-msg">${safeMsg}</div>` : ''}
        </div>
        <div class="gate-notif-time">${time}</div>
      </div>`;
  }

  function renderList(notifs) {
    if (!notifs || !notifs.length) {
      return '<div class="gate-bell-empty"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0-9 9 9 9 0 0 0 18 0 6 6 0 0 0-9-9Z"/></svg> Aucune notification</div>';
    }
    return notifs.map(renderItem).join('');
  }

  // === WIDGET ===
  function GateNotifications() {
    let mountEl = null;
    let dropdown = null;
    let badge = null;
    let listContainer = null;
    let isOpen = false;
    let pollTimer = null;
    let unreadCount = 0;
    let lastNotifs = [];

    function build(target) {
      injectStyles();
      mountEl = target;
      mountEl.classList.add('gate-bell');
      mountEl.innerHTML = `
        <button class="gate-bell-btn" type="button" aria-label="Notifications" title="Notifications">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>
          <span class="gate-bell-badge" style="display:none;">0</span>
        </button>
        <div class="gate-bell-dropdown animate__animated" role="dialog" aria-label="Notifications">
          <div class="gate-bell-header">
            <span class="gate-bell-title"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg> Notifications</span>
            <button class="gate-bell-mark-all" type="button">Tout marquer comme lu</button>
          </div>
          <div class="gate-bell-list"><div class="gate-bell-empty">Chargement…</div></div>
          <div class="gate-bell-footer"><a href="#" class="gate-bell-refresh">↻ Actualiser</a></div>
        </div>`;

      const btn = mountEl.querySelector('.gate-bell-btn');
      badge = mountEl.querySelector('.gate-bell-badge');
      dropdown = mountEl.querySelector('.gate-bell-dropdown');
      listContainer = mountEl.querySelector('.gate-bell-list');

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggle();
      });

      mountEl.querySelector('.gate-bell-mark-all').addEventListener('click', async (e) => {
        e.stopPropagation();
        await apiMarkAllRead();
        await refresh(true);
      });

      mountEl.querySelector('.gate-bell-refresh').addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        await refresh(true);
      });

      // Click outside to close
      document.addEventListener('click', (e) => {
        if (isOpen && !mountEl.contains(e.target)) close();
      });

      // Click on a notification
      listContainer.addEventListener('click', async (e) => {
        const item = e.target.closest('.gate-notif');
        if (!item) return;
        const id = item.dataset.id;
        const link = item.dataset.link;
        if (id) {
          item.classList.remove('unread');
          await apiMarkRead(id);
          updateBadge(Math.max(0, unreadCount - 1));
        }
        if (link) {
          window.location.href = link;
        }
      });
    }

    function updateBadge(count) {
      unreadCount = count;
      if (!badge) return;
      if (count > 0) {
        badge.textContent = count > 99 ? '99+' : count;
        badge.style.display = 'inline-flex';
      } else {
        badge.style.display = 'none';
      }
    }

    function toggle() {
      isOpen ? close() : open();
    }

    function open() {
      if (!dropdown) return;
      dropdown.classList.add('open', 'animate__fadeInDown', 'animate__faster');
      isOpen = true;
      refresh();
    }

    function close() {
      if (!dropdown) return;
      dropdown.classList.remove('open', 'animate__fadeInDown');
      isOpen = false;
    }

    async function refresh(force = false) {
      try {
        const [notifs, count] = await Promise.all([apiList(false), apiCountUnread()]);
        lastNotifs = notifs;
        updateBadge(count);
        if (listContainer) listContainer.innerHTML = renderList(notifs);
      } catch (e) {
        if (listContainer && force) {
          listContainer.innerHTML = '<div class="gate-bell-empty"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg> Erreur de chargement</div>';
        }
      }
    }

    function startPolling() {
      stopPolling();
      pollTimer = setInterval(async () => {
        try {
          const count = await apiCountUnread();
          updateBadge(count);
          if (isOpen) await refresh();
        } catch (e) {}
      }, POLL_INTERVAL_MS);
    }

    function stopPolling() {
      if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
    }

    return {
      mount(target) {
        if (typeof target === 'string') target = document.querySelector(target);
        if (!target) return;
        build(target);
        refresh();
        startPolling();
      },
      refresh,
      destroy() {
        stopPolling();
        if (mountEl) mountEl.innerHTML = '';
      },
    };
  }

  // Singleton + auto-mount on [data-gate-bell] elements
  window.GateNotifications = GateNotifications();

  function autoMount() {
    const target = document.querySelector('[data-gate-bell]');
    if (target) window.GateNotifications.mount(target);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoMount);
  } else {
    autoMount();
  }
})();
