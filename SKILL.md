/* ============================================
   GATE - Core JavaScript (Hostinger/PHP API)
   API helpers, Auth, Toasts, Utilities
   ============================================ */

const API = '/api';

// --- Register Service Worker for PWA ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then(reg => console.log('[SW] Registered:', reg.scope))
      .catch(err => console.log('[SW] Registration failed:', err));
  });
}

// --- API Helper ---
async function fetchAPI(endpoint, options = {}) {
  const url = `${API}${endpoint}`;
  const config = {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  };
  if (options.body && typeof options.body === 'object') {
    config.body = JSON.stringify(options.body);
  }
  const res = await fetch(url, config);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Erreur serveur' }));
    throw new Error(err.detail || `Erreur ${res.status}`);
  }
  return res.json();
}

// --- Auth Module ---
const Auth = {
  user: null,
  
  async init() {
    try {
      this.user = await fetchAPI('/auth.php?action=me');
      return this.user;
    } catch {
      this.user = null;
      return null;
    }
  },

  async login(email, password) {
    const data = await fetchAPI('/auth.php?action=login', {
      method: 'POST',
      body: { email, password },
    });
    this.user = data;
    return data;
  },

  async register(formData) {
    const data = await fetchAPI('/auth.php?action=register', {
      method: 'POST',
      body: formData,
    });
    this.user = data;
    return data;
  },

  async logout() {
    try { await fetchAPI('/auth.php?action=logout', { method: 'POST' }); } catch {}
    this.user = null;
    window.location.href = '/';
  },

  isLoggedIn() { return !!this.user; },
  isAdmin() { return this.user && (this.user.role === 'ORG_ADMIN' || this.user.role === 'SUPER_ADMIN'); },
  isSuperAdmin() { return this.user?.role === 'SUPER_ADMIN'; },
};

// --- Toast System ---
const Toast = {
  container: null,

  init() {
    if (this.container) return;
    this.container = document.createElement('div');
    this.container.className = 'toast-container';
    document.body.appendChild(this.container);
  },

  show(message, type = 'info') {
    this.init();
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    this.container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  },

  success(msg) { this.show(msg, 'success'); },
  error(msg) { this.show(msg, 'error'); },
  info(msg) { this.show(msg, 'info'); },
};

// --- Date/Time Utilities ---
function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
}

function formatDateLong(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function formatTime(timeStr) {
  return timeStr || '';
}

function formatPrice(price) {
  if (price === 0 || price === null || price === undefined) return 'Gratuit';
  return `${parseFloat(price).toFixed(2)}€`;
}

function formatPriceShort(price) {
  if (price === 0 || price === null || price === undefined) return 'Gratuit';
  return `Dès ${parseFloat(price).toFixed(0)}€`;
}

// --- URL Helpers ---
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

function setParams(params) {
  const url = new URL(window.location);
  for (const [k, v] of Object.entries(params)) {
    if (v) url.searchParams.set(k, v);
    else url.searchParams.delete(k);
  }
  window.history.replaceState({}, '', url);
}

function navigateTo(path) {
  window.location.href = path;
}

// --- Lucide Icons (inline SVGs) ---
const Icons = {
  home: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`,
  search: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  ticket: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/></svg>`,
  user: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  calendar: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
  clock: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  mapPin: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  share: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  chevronDown: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  tag: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>`,
  check: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  x: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  shoppingBag: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  alertCircle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`,
  logOut: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>`,
  layoutDashboard: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
  repeatCw: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m2 4 3 3 3-3"/><path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L2 9"/><path d="m22 20-3-3-3 3"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L22 15"/></svg>`,
};

// --- Global Footer Renderer ---
function renderGlobalFooter() {
  // Ne pas afficher le footer sur les pages admin
  if (window.location.pathname.startsWith('/admin/')) {
    return;
  }

  // Vérifier si le footer existe déjà
  if (document.getElementById('globalFooter')) {
    return;
  }

  const footer = document.createElement('footer');
  footer.id = 'globalFooter';
  footer.className = 'global-footer';
  footer.style.cssText = `
    background-color: var(--bg-secondary);
    border-top: 1px solid var(--border-color);
    padding: 24px 16px 80px;
    margin-top: 48px;
  `;

  footer.innerHTML = `
    <div style="max-width: 800px; margin: 0 auto;">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 24px; margin-bottom: 24px;">
        <div>
          <h3 style="font-size: 14px; font-weight: 600; margin-bottom: 12px; color: var(--text-primary);">Légal</h3>
          <ul style="list-style: none; padding: 0; margin: 0;">
            <li style="margin-bottom: 8px;"><a href="/cgu.html" style="color: var(--text-muted); text-decoration: none; font-size: 13px;">Conditions Générales d'Utilisation</a></li>
            <li style="margin-bottom: 8px;"><a href="/cgo.html" style="color: var(--text-muted); text-decoration: none; font-size: 13px;">Conditions Générales Organisateur</a></li>
            <li style="margin-bottom: 8px;"><a href="/cgv.html" style="color: var(--text-muted); text-decoration: none; font-size: 13px;">Conditions Générales de Vente</a></li>
            <li style="margin-bottom: 8px;"><a href="/mentions-legales.html" style="color: var(--text-muted); text-decoration: none; font-size: 13px;">Mentions Légales</a></li>
            <li style="margin-bottom: 8px;"><a href="/politique-confidentialite.html" style="color: var(--text-muted); text-decoration: none; font-size: 13px;">Politique de Confidentialité</a></li>
            <li style="margin-bottom: 8px;"><a href="/cookies.html" style="color: var(--text-muted); text-decoration: none; font-size: 13px;">Cookies</a></li>
          </ul>
        </div>
        
        <div>
          <h3 style="font-size: 14px; font-weight: 600; margin-bottom: 12px; color: var(--text-primary);">Contact</h3>
          <ul style="list-style: none; padding: 0; margin: 0;">
            <li style="margin-bottom: 8px; color: var(--text-muted); font-size: 13px;">Email: [EMAIL DE CONTACT]</li>
            <li style="margin-bottom: 8px; color: var(--text-muted); font-size: 13px;">Tél: [NUMÉRO DE TÉLÉPHONE]</li>
          </ul>
        </div>
      </div>
      
      <div style="border-top: 1px solid var(--border-color); padding-top: 16px; text-align: center;">
        <p style="color: var(--text-muted); font-size: 12px; margin: 0;">
          © ${new Date().getFullYear()} Gate - Tous droits réservés
        </p>
      </div>
    </div>
  `;

  document.body.appendChild(footer);
}

// --- Bottom Nav Component ---
function renderBottomNav(activePage) {
  const items = [
    { id: 'home', label: 'Accueil', icon: Icons.home, href: '/' },
    { id: 'search', label: 'Recherche', icon: Icons.search, href: '/search.html' },
    { id: 'wallet', label: 'Billets', icon: Icons.ticket, href: '/wallet.html' },
    { id: 'profile', label: 'Profil', icon: Icons.user, href: '/profile.html' },
  ];
  const nav = document.createElement('nav');
  nav.className = 'bottom-nav';
  nav.setAttribute('data-testid', 'bottom-nav');
  nav.innerHTML = items.map(item => `
    <a href="${item.href}" class="${item.id === activePage ? 'active' : ''}" data-testid="nav-${item.id}">
      ${item.icon}
      <span>${item.label}</span>
    </a>
  `).join('');
  document.body.appendChild(nav);
  
  // Render global footer on public pages
  renderGlobalFooter();
}

// --- Utility: Render a loading screen ---
function showLoading(container) {
  container.innerHTML = `
    <div class="loading-screen">
      <div class="spinner"></div>
    </div>
  `;
}

// --- Utility: Create element from HTML string ---
function html(strings, ...values) {
  const template = document.createElement('template');
  template.innerHTML = strings.reduce((acc, str, i) => acc + str + (values[i] ?? ''), '');
  return template.content;
}

// --- QR Code generation ---
// Utilise l'API QR Server (gratuite et fiable)
function generateQRCode(text, size = 160) {
  const encodedText = encodeURIComponent(text);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedText}&format=svg&margin=10`;
  return `<img src="${qrUrl}" alt="QR Code" style="width:${size}px;height:${size}px;border-radius:12px;background:white;" onerror="this.outerHTML=generateQRPlaceholder('${text}',${size})">`;
}

// Fallback si l'API QR ne fonctionne pas
function generateQRPlaceholder(text, size = 160) {
  return `<div style="width:${size}px;height:${size}px;background:white;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#000;font-size:10px;text-align:center;padding:8px;font-family:monospace;word-break:break-all;">${text.substring(0, 30)}</div>`;
}



// ============ RGPD COOKIE BANNER ============
function initCookieBanner() {
  // Vérifier si l'utilisateur a déjà fait un choix
  const prefs = localStorage.getItem('gate_cookie_prefs');
  const bannerDismissed = localStorage.getItem('gate_cookie_banner_dismissed');
  
  if (prefs || bannerDismissed) return; // Déjà configuré
  
  // Créer le banner
  const banner = document.createElement('div');
  banner.id = 'cookieBanner';
  banner.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:var(--bg-secondary);border-top:1px solid var(--admin-border);padding:20px;z-index:9999;box-shadow:0 -4px 20px rgba(0,0,0,0.3);';
  banner.innerHTML = `
    <div style="max-width:1200px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:16px;">
      <div style="flex:1;min-width:300px;">
        <h3 style="font-size:1.1rem;font-weight:600;margin-bottom:8px;display:flex;align-items:center;gap:8px;"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M4.22 4.22 19.78 19.78"/></svg> Nous utilisons des cookies</h3>
        <p style="font-size:0.9rem;color:var(--text-muted);">
          Nous utilisons des cookies pour améliorer votre expérience et analyser le trafic. 
          <a href="/cookies.html" style="color:var(--accent);text-decoration:underline;">Gérer mes préférences</a> · 
          <a href="/politique-confidentialite.html" style="color:var(--accent);text-decoration:underline;">Politique de confidentialité</a>
        </p>
      </div>
      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <button onclick="acceptAllCookies()" class="btn btn-primary" style="white-space:nowrap;">Tout Accepter</button>
        <button onclick="rejectAllCookies()" class="btn btn-secondary" style="white-space:nowrap;">Tout Refuser</button>
        <button onclick="dismissCookieBanner()" class="btn btn-ghost" style="white-space:nowrap;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg></button>
      </div>
    </div>
  `;
  
  document.body.appendChild(banner);
}

function acceptAllCookies() {
  localStorage.setItem('gate_cookie_prefs', JSON.stringify({ analytics: true, marketing: true }));
  localStorage.setItem('gate_cookie_banner_dismissed', 'true');
  document.getElementById('cookieBanner')?.remove();
  Toast.success('Cookies acceptés');
  window.location.reload(); // Recharger pour activer GTM
}

function rejectAllCookies() {
  localStorage.setItem('gate_cookie_prefs', JSON.stringify({ analytics: false, marketing: false }));
  localStorage.setItem('gate_cookie_banner_dismissed', 'true');
  document.getElementById('cookieBanner')?.remove();
  Toast.info('Cookies refusés');
}

function dismissCookieBanner() {
  localStorage.setItem('gate_cookie_banner_dismissed', 'true');
  document.getElementById('cookieBanner')?.remove();
}

// Initialiser le banner au chargement
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCookieBanner);
} else {
  initCookieBanner();
}



// ============ VIDEO IFRAME PARSER ============
const VideoParser = {
  /**
   * Parser une URL vidéo et retourner l'embed code
   */
  parse(url) {
    if (!url) return null;
    
    // YouTube
    if (url.includes('youtube.com') || url.includes('youtu.be')) {
      const videoId = this.extractYouTubeId(url);
      if (videoId) {
        return {
          type: 'youtube',
          videoId,
          embedUrl: `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1`,
          thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
        };
      }
    }
    
    // TikTok
    if (url.includes('tiktok.com')) {
      const videoId = this.extractTikTokId(url);
      if (videoId) {
        return {
          type: 'tiktok',
          videoId,
          embedUrl: `https://www.tiktok.com/embed/v2/${videoId}`,
          thumbnailUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=400' // Placeholder
        };
      }
    }
    
    // Instagram Reels
    if (url.includes('instagram.com')) {
      const postId = this.extractInstagramId(url);
      if (postId) {
        return {
          type: 'instagram',
          postId,
          embedUrl: `https://www.instagram.com/p/${postId}/embed`,
          thumbnailUrl: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=400' // Placeholder
        };
      }
    }
    
    // Vimeo
    if (url.includes('vimeo.com')) {
      const videoId = this.extractVimeoId(url);
      if (videoId) {
        return {
          type: 'vimeo',
          videoId,
          embedUrl: `https://player.vimeo.com/video/${videoId}?autoplay=1&muted=1`,
          thumbnailUrl: `https://vumbnail.com/${videoId}.jpg`
        };
      }
    }
    
    return null;
  },
  
  extractYouTubeId(url) {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length == 11) ? match[7] : null;
  },
  
  extractTikTokId(url) {
    const match = url.match(/\/video\/(\d+)/);
    return match ? match[1] : null;
  },
  
  extractInstagramId(url) {
    const match = url.match(/\/p\/([A-Za-z0-9_-]+)/);
    return match ? match[1] : null;
  },
  
  extractVimeoId(url) {
    const match = url.match(/vimeo\.com\/(\d+)/);
    return match ? match[1] : null;
  }
};

/**
 * Ouvrir vidéo dans modal plein écran
 */
function openVideoModal(embedUrl) {
  const modal = document.createElement('div');
  modal.id = 'videoModal';
  modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.95);z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;';
  modal.innerHTML = `
    <button onclick="closeVideoModal()" style="position:absolute;top:20px;right:20px;background:rgba(255,255,255,0.1);border:none;color:white;width:40px;height:40px;border-radius:50%;font-size:24px;cursor:pointer;z-index:100000;">×</button>
    <iframe src="${embedUrl}" frameborder="0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen style="width:100%;max-width:900px;height:70vh;border-radius:12px;"></iframe>
  `;
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  if (modal) {
    modal.remove();
    document.body.style.overflow = '';
  }
}

// Exposer globalement
window.VideoParser = VideoParser;
window.openVideoModal = openVideoModal;
window.closeVideoModal = closeVideoModal;
