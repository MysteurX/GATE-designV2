/* ============================================
   GATE - Design System
   Dark OLED theme with violet accent
   ============================================ */

/* --- Google Fonts --- */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Inter:wght@300;400;500;600;700&display=swap');

/* --- CSS Variables --- */
:root {
  --bg-primary: #000000;
  --bg-secondary: #0a0a0a;
  --bg-card: rgba(255,255,255,0.05);
  --bg-card-hover: rgba(255,255,255,0.08);
  --bg-glass: rgba(255,255,255,0.1);
  --bg-glass-strong: rgba(255,255,255,0.15);
  --bg-input: rgba(255,255,255,0.1);
  --border-subtle: rgba(255,255,255,0.1);
  --border-medium: rgba(255,255,255,0.15);
  --text-primary: #ffffff;
  --text-secondary: rgba(255,255,255,0.7);
  --text-muted: rgba(255,255,255,0.5);
  --text-dim: rgba(255,255,255,0.3);
  --accent: #A855F7;
  --accent-hover: #9333EA;
  --accent-soft: rgba(168,85,247,0.2);
  --accent-text: #C084FC;
  --success: #22C55E;
  --error: #EF4444;
  --warning: #F59E0B;
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 20px;
  --radius-2xl: 24px;
  --radius-full: 9999px;
  --shadow-card: 0 4px 24px rgba(0,0,0,0.4);
  --transition: 0.2s ease;
  /* Admin */
  --admin-bg: #18181B;
  --admin-bg-card: #27272A;
  --admin-border: #3F3F46;
  --admin-text: #FAFAFA;
  --admin-text-muted: #A1A1AA;
}

/* --- Reset --- */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html { font-size: 16px; -webkit-text-size-adjust: 100%; scroll-behavior: smooth; }
body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background: var(--bg-primary);
  color: var(--text-primary);
  min-height: 100vh;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
a { color: inherit; text-decoration: none; }
img { max-width: 100%; display: block; }
button { cursor: pointer; font-family: inherit; border: none; }
input, select, textarea { font-family: inherit; outline: none; }
ul, ol { list-style: none; }

/* --- Typography --- */
.font-outfit { font-family: 'Outfit', sans-serif; }
h1, h2, h3, .heading { font-family: 'Outfit', sans-serif; font-weight: 700; letter-spacing: -0.02em; }
h1 { font-size: 2.25rem; }
h2 { font-size: 1.25rem; }
h3 { font-size: 1.1rem; }
.text-xs { font-size: 0.75rem; }
.text-sm { font-size: 0.875rem; }
.text-base { font-size: 1rem; }
.text-lg { font-size: 1.125rem; }
.text-xl { font-size: 1.25rem; }
.text-2xl { font-size: 1.5rem; }
.text-3xl { font-size: 1.875rem; }
.text-4xl { font-size: 2.25rem; }
.text-5xl { font-size: 3rem; }
.font-light { font-weight: 300; }
.font-normal { font-weight: 400; }
.font-medium { font-weight: 500; }
.font-semibold { font-weight: 600; }
.font-bold { font-weight: 700; }
.font-extrabold { font-weight: 800; }
.text-white { color: var(--text-primary); }
.text-secondary { color: var(--text-secondary); }
.text-muted { color: var(--text-muted); }
.text-accent { color: var(--accent-text); }
.text-center { text-align: center; }
.uppercase { text-transform: uppercase; }
.tracking-wide { letter-spacing: 0.05em; }
.tracking-wider { letter-spacing: 0.1em; }

/* --- Layout --- */
.container { width: 100%; max-width: 480px; margin: 0 auto; padding: 0 16px; }
.container-wide { width: 100%; max-width: 1200px; margin: 0 auto; padding: 0 24px; }

/* Responsive Container */
@media (min-width: 768px) {
  .container { max-width: 720px; padding: 0 24px; }
}
@media (min-width: 1024px) {
  .container { max-width: 960px; padding: 0 32px; }
}
.flex { display: flex; }
.flex-col { flex-direction: column; }
.flex-row { flex-direction: row; }
.items-center { align-items: center; }
.items-start { align-items: flex-start; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.justify-end { justify-content: flex-end; }
.gap-1 { gap: 4px; }
.gap-2 { gap: 8px; }
.gap-3 { gap: 12px; }
.gap-4 { gap: 16px; }
.gap-6 { gap: 24px; }
.gap-8 { gap: 32px; }
.w-full { width: 100%; }
.h-full { height: 100%; }
.min-h-screen { min-height: 100vh; }
.relative { position: relative; }
.absolute { position: absolute; }
.fixed { position: fixed; }
.sticky { position: sticky; }
.inset-0 { top: 0; right: 0; bottom: 0; left: 0; }
.z-10 { z-index: 10; }
.z-20 { z-index: 20; }
.z-50 { z-index: 50; }
.overflow-hidden { overflow: hidden; }
.overflow-x-auto { overflow-x: auto; }
.hidden { display: none !important; }
.block { display: block; }
.inline-block { display: inline-block; }
.grid { display: grid; }
.grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
.grid-cols-3 { grid-template-columns: repeat(3, 1fr); }

/* --- Spacing --- */
.p-2 { padding: 8px; }
.p-3 { padding: 12px; }
.p-4 { padding: 16px; }
.p-6 { padding: 24px; }
.px-3 { padding-left: 12px; padding-right: 12px; }
.px-4 { padding-left: 16px; padding-right: 16px; }
.px-5 { padding-left: 20px; padding-right: 20px; }
.px-6 { padding-left: 24px; padding-right: 24px; }
.py-2 { padding-top: 8px; padding-bottom: 8px; }
.py-3 { padding-top: 12px; padding-bottom: 12px; }
.py-4 { padding-top: 16px; padding-bottom: 16px; }
.py-6 { padding-top: 24px; padding-bottom: 24px; }
.py-8 { padding-top: 32px; padding-bottom: 32px; }
.pt-4 { padding-top: 16px; }
.pt-6 { padding-top: 24px; }
.pb-4 { padding-bottom: 16px; }
.pb-24 { padding-bottom: 96px; }
.pb-32 { padding-bottom: 128px; }
.mt-1 { margin-top: 4px; }
.mt-2 { margin-top: 8px; }
.mt-3 { margin-top: 12px; }
.mt-4 { margin-top: 16px; }
.mt-6 { margin-top: 24px; }
.mt-8 { margin-top: 32px; }
.mb-1 { margin-bottom: 4px; }
.mb-2 { margin-bottom: 8px; }
.mb-3 { margin-bottom: 12px; }
.mb-4 { margin-bottom: 16px; }
.mb-6 { margin-bottom: 24px; }
.ml-auto { margin-left: auto; }
.mx-auto { margin-left: auto; margin-right: auto; }

/* --- Components: Buttons --- */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 24px;
  border-radius: var(--radius-xl);
  font-weight: 600;
  font-size: 0.95rem;
  transition: all var(--transition);
  border: none;
  cursor: pointer;
  white-space: nowrap;
}
.btn-primary {
  background: var(--accent);
  color: white;
}
.btn-primary:hover { background: var(--accent-hover); transform: translateY(-1px); }
.btn-secondary {
  background: var(--bg-glass);
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
}
.btn-secondary:hover { background: var(--bg-glass-strong); }
.btn-ghost {
  background: transparent;
  color: var(--text-secondary);
  padding: 8px 12px;
}
.btn-ghost:hover { color: var(--text-primary); background: var(--bg-glass); }
.btn-sm { padding: 8px 16px; font-size: 0.85rem; border-radius: var(--radius-md); }
.btn-lg { padding: 16px 32px; font-size: 1.05rem; }
.btn-full { width: 100%; }
.btn-icon {
  width: 40px; height: 40px; padding: 0;
  border-radius: var(--radius-full);
  display: flex; align-items: center; justify-content: center;
  background: var(--bg-glass);
  color: var(--text-primary);
  border: 1px solid var(--border-subtle);
  transition: all var(--transition);
  backdrop-filter: blur(12px);
}
.btn-icon:hover { background: var(--bg-glass-strong); }

/* --- Components: Inputs --- */
.input-group { display: flex; flex-direction: column; gap: 6px; }
.input-group label {
  font-size: 0.85rem;
  color: var(--text-secondary);
  font-weight: 500;
}
.input {
  width: 100%;
  padding: 12px 16px;
  background: var(--bg-input);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-xl);
  color: var(--text-primary);
  font-size: 0.95rem;
  transition: border var(--transition);
}
.input:focus { border-color: var(--accent); }
.input::placeholder { color: var(--text-muted); }
select.input {
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='rgba(255,255,255,0.5)' viewBox='0 0 16 16'%3E%3Cpath d='M4.646 5.646a.5.5 0 0 1 .708 0L8 8.293l2.646-2.647a.5.5 0 0 1 .708.708l-3 3a.5.5 0 0 1-.708 0l-3-3a.5.5 0 0 1 0-.708z'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  padding-right: 36px;
}
select.input option { background: #1a1a1a; color: white; }

/* --- Components: Cards --- */
.card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-2xl);
  overflow: hidden;
  transition: all var(--transition);
}
.card:hover { background: var(--bg-card-hover); }
.card-body { padding: 16px; }

/* --- Event Card (Homepage) --- */
.event-card {
  min-width: 260px;
  max-width: 280px;
  border-radius: var(--radius-2xl);
  overflow: hidden;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  flex-shrink: 0;
  transition: transform var(--transition);
  cursor: pointer;
}
.event-card:hover { transform: translateY(-4px); }
.event-card .image-wrapper {
  position: relative;
  width: 100%;
  aspect-ratio: 4/3;
  overflow: hidden;
}
.event-card .image-wrapper img {
  width: 100%; height: 100%;
  object-fit: cover;
}
.event-card .image-overlay {
  position: absolute; bottom: 0; left: 0; right: 0;
  height: 60%;
  background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
}
.event-card .image-info {
  position: absolute; bottom: 0; left: 0; right: 0;
  padding: 16px;
}
.event-card .event-title {
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: 1.05rem;
  line-height: 1.2;
  margin-bottom: 4px;
}
.event-card .event-meta {
  font-size: 0.8rem;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 6px;
}
.event-card .event-price {
  display: inline-block;
  background: var(--accent);
  color: white;
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 700;
  margin-top: 6px;
}
.event-card .event-city-badge {
  position: absolute;
  top: 12px; left: 12px;
  background: var(--accent-soft);
  color: var(--accent-text);
  padding: 4px 10px;
  border-radius: var(--radius-full);
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  backdrop-filter: blur(8px);
}

/* Event list card (vertical) */
.event-list-card {
  display: flex;
  gap: 14px;
  padding: 12px;
  border-radius: var(--radius-xl);
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  cursor: pointer;
  transition: all var(--transition);
}
.event-list-card:hover { background: var(--bg-card-hover); }
.event-list-card .thumb {
  width: 80px; height: 80px;
  border-radius: var(--radius-md);
  overflow: hidden;
  flex-shrink: 0;
}
.event-list-card .thumb img { width: 100%; height: 100%; object-fit: cover; }
.event-list-card .info { flex: 1; display: flex; flex-direction: column; justify-content: center; gap: 4px; }
.event-list-card .info .title { font-family: 'Outfit', sans-serif; font-weight: 600; font-size: 0.95rem; }
.event-list-card .info .meta { font-size: 0.8rem; color: var(--text-secondary); }
.event-list-card .info .price { font-size: 0.85rem; font-weight: 600; color: var(--accent-text); }

/* --- Scroll Horizontal --- */
.scroll-h {
  display: flex;
  gap: 14px;
  overflow-x: auto;
  padding-bottom: 8px;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}
.scroll-h::-webkit-scrollbar { display: none; }
.scroll-h > * { scroll-snap-align: start; }

/* Desktop: Convert scroll-h to grid */
@media (min-width: 768px) {
  .scroll-h {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    overflow-x: visible;
    gap: 20px;
  }
  .event-card {
    min-width: auto;
    max-width: none;
  }
}
@media (min-width: 1024px) {
  .scroll-h {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
  }
}

/* --- Filter Pills --- */
.filter-pills {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 4px 0;
  scrollbar-width: none;
}
.filter-pills::-webkit-scrollbar { display: none; }
.pill {
  padding: 8px 18px;
  border-radius: var(--radius-full);
  font-size: 0.85rem;
  font-weight: 500;
  white-space: nowrap;
  transition: all var(--transition);
  cursor: pointer;
  background: var(--bg-glass);
  color: var(--text-secondary);
  border: 1px solid transparent;
}
.pill:hover { background: var(--bg-glass-strong); color: var(--text-primary); }
.pill.active {
  background: var(--accent);
  color: white;
  border-color: var(--accent);
}

/* --- Search Bar --- */
.search-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  background: var(--bg-glass);
  backdrop-filter: blur(20px);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-full);
  padding: 12px 18px;
  transition: border var(--transition);
}
.search-bar:focus-within { border-color: var(--accent); }
.search-bar svg { color: var(--text-muted); flex-shrink: 0; width: 18px; height: 18px; }
.search-bar input {
  flex: 1;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font-size: 0.95rem;
}
.search-bar input::placeholder { color: var(--text-muted); }

/* --- Badge --- */
.badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 0.75rem;
  font-weight: 600;
}
.badge-accent { background: var(--accent-soft); color: var(--accent-text); }
.badge-success { background: rgba(34,197,94,0.15); color: #4ADE80; }
.badge-error { background: rgba(239,68,68,0.15); color: #F87171; }
.badge-warning { background: rgba(245,158,11,0.15); color: #FBBF24; }
.badge-neutral { background: var(--bg-glass); color: var(--text-secondary); }

/* --- Bottom Navigation --- */
.bottom-nav {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  background: rgba(0,0,0,0.92);
  backdrop-filter: blur(20px);
  border-top: 1px solid var(--border-subtle);
  display: flex;
  justify-content: space-around;
  padding: 8px 0 env(safe-area-inset-bottom, 8px);
  z-index: 50;
}
.bottom-nav a {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 8px 16px;
  color: var(--text-muted);
  font-size: 0.7rem;
  font-weight: 500;
  transition: color var(--transition);
}
.bottom-nav a svg { width: 22px; height: 22px; }
.bottom-nav a.active { color: var(--accent-text); }
.bottom-nav a:hover { color: var(--text-primary); }

/* Desktop: Convert bottom nav to top header */
@media (min-width: 768px) {
  .bottom-nav {
    top: 0;
    bottom: auto;
    border-top: none;
    border-bottom: 1px solid var(--border-subtle);
    padding: 12px 24px;
  }
  .bottom-nav a {
    flex-direction: row;
    gap: 8px;
    font-size: 0.9rem;
    padding: 10px 16px;
  }
  .container.pb-24 {
    padding-bottom: 24px;
  }
  .container.pt-4 {
    padding-top: 80px;
  }
}

/* --- Header --- */
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
}
.logo {
  font-family: 'Outfit', sans-serif;
  font-weight: 900;
  font-size: 1.8rem;
  letter-spacing: 0.15em;
  color: var(--text-primary);
}

/* --- Section --- */
.section-title {
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: 1.15rem;
  margin-bottom: 14px;
}

/* --- Auth Page --- */
.auth-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
}
.auth-box {
  width: 100%;
  max-width: 420px;
}
.auth-tabs {
  display: flex;
  gap: 0;
  margin-bottom: 32px;
  border-bottom: 1px solid var(--border-subtle);
}
.auth-tab {
  flex: 1;
  padding: 14px;
  text-align: center;
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--text-muted);
  background: transparent;
  border: none;
  border-bottom: 2px solid transparent;
  transition: all var(--transition);
  cursor: pointer;
}
.auth-tab.active {
  color: var(--text-primary);
  border-bottom-color: var(--accent);
}
.auth-form { display: flex; flex-direction: column; gap: 16px; }

/* --- Event Detail Page --- */
.event-hero {
  position: relative;
  width: 100%;
  aspect-ratio: 16/10;
  overflow: hidden;
}
.event-hero img { width: 100%; height: 100%; object-fit: cover; }
.event-hero .gradient-overlay {
  position: absolute; inset: 0;
  background: linear-gradient(to top, var(--bg-primary) 0%, rgba(0,0,0,0.5) 40%, transparent 100%);
}
.event-hero .nav-buttons {
  position: absolute;
  top: 16px; left: 16px; right: 16px;
  display: flex;
  justify-content: space-between;
  z-index: 10;
}

/* Event Hero Responsive */
@media (min-width: 768px) {
  .event-hero {
    aspect-ratio: 21/9;
  }
}
@media (min-width: 1024px) {
  .event-hero {
    aspect-ratio: 24/9;
  }
}
.info-pill {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: var(--bg-glass);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-xl);
  font-size: 0.85rem;
  color: var(--text-secondary);
  backdrop-filter: blur(8px);
}
.info-pill svg { width: 16px; height: 16px; color: var(--accent-text); }

/* --- Tier Card --- */
.tier-card {
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: var(--radius-2xl);
  padding: 18px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all var(--transition);
  cursor: pointer;
}
.tier-card:hover { border-color: var(--accent); background: var(--bg-card-hover); }
.tier-card.selected { border-color: var(--accent); background: var(--accent-soft); }
.tier-card .tier-name { font-weight: 600; font-size: 0.95rem; }
.tier-card .tier-meta { font-size: 0.8rem; color: var(--text-secondary); margin-top: 2px; }
.tier-card .tier-price { font-family: 'Outfit', sans-serif; font-weight: 700; font-size: 1.1rem; color: var(--accent-text); }

/* --- Sticky CTA --- */
.sticky-cta {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  padding: 16px;
  background: linear-gradient(to top, var(--bg-primary) 80%, transparent);
  z-index: 40;
}
.sticky-cta .btn {
  width: 100%;
  padding: 16px;
  font-size: 1rem;
  border-radius: var(--radius-2xl);
}

/* Desktop: Center sticky CTA with max-width */
@media (min-width: 768px) {
  .sticky-cta {
    display: flex;
    justify-content: center;
  }
  .sticky-cta .btn {
    max-width: 420px;
  }
}

/* --- Wallet / Gate Pass --- */
.gate-pass {
  background: linear-gradient(135deg, #1a1a2e 0%, #0d0d1a 100%);
  border: 1px solid var(--border-medium);
  border-radius: var(--radius-2xl);
  padding: 24px;
  text-align: center;
}
.gate-pass .pass-header {
  font-family: 'Outfit', sans-serif;
  font-weight: 800;
  font-size: 0.85rem;
  letter-spacing: 0.15em;
  color: var(--accent-text);
  margin-bottom: 16px;
}
.gate-pass .qr-container {
  background: white;
  border-radius: var(--radius-lg);
  padding: 16px;
  display: inline-block;
  margin: 12px 0;
}
.gate-pass .pass-event-name {
  font-family: 'Outfit', sans-serif;
  font-weight: 700;
  font-size: 1.1rem;
  margin-top: 12px;
}
.gate-pass .pass-meta {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin-top: 4px;
}

/* Wallet Responsive: Grid layout on desktop */
@media (min-width: 768px) {
  #ticketsList {
    display: grid !important;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
}
@media (min-width: 1024px) {
  #ticketsList {
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
}

/* --- Toast / Notification --- */
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.toast {
  padding: 14px 20px;
  border-radius: var(--radius-lg);
  font-size: 0.9rem;
  font-weight: 500;
  backdrop-filter: blur(20px);
  animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
  max-width: 360px;
}
.toast-success { background: rgba(34,197,94,0.9); color: white; }
.toast-error { background: rgba(239,68,68,0.9); color: white; }
.toast-info { background: rgba(168,85,247,0.9); color: white; }

/* --- Modal / Overlay --- */
.modal-overlay {
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.7);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  padding: 16px;
  opacity: 0;
  transition: opacity 0.2s;
}
.modal-overlay.active { opacity: 1; }
.modal {
  background: #1a1a1a;
  border: 1px solid var(--border-medium);
  border-radius: var(--radius-2xl);
  padding: 24px;
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  transform: translateY(20px);
  transition: transform 0.3s;
}
.modal-overlay.active .modal { transform: translateY(0); }

/* --- Loading --- */
.spinner {
  width: 32px; height: 32px;
  border: 3px solid var(--border-subtle);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
.loading-screen {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* --- Table (Admin) --- */
.table-wrapper { overflow-x: auto; }
.table {
  width: 100%;
  border-collapse: collapse;
}
.table th, .table td {
  padding: 12px 16px;
  text-align: left;
  font-size: 0.85rem;
  border-bottom: 1px solid var(--border-subtle);
}
.table th {
  color: var(--text-muted);
  font-weight: 600;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.table td { color: var(--text-secondary); }
.table tr:hover td { background: var(--bg-card); }

/* --- Admin Layout --- */
.admin-layout {
  display: flex;
  min-height: 100vh;
  background: var(--admin-bg);
}
.admin-sidebar {
  width: 260px;
  background: #111113;
  border-right: 1px solid var(--admin-border);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  position: fixed;
  top: 0; left: 0; bottom: 0;
  z-index: 30;
}
.admin-sidebar .sidebar-header {
  padding: 24px 20px;
  border-bottom: 1px solid var(--admin-border);
}
.admin-sidebar .sidebar-nav {
  flex: 1;
  padding: 16px 12px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.admin-sidebar .nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  color: var(--admin-text-muted);
  font-size: 0.9rem;
  font-weight: 500;
  transition: all var(--transition);
  cursor: pointer;
}
.admin-sidebar .nav-item:hover { background: rgba(255,255,255,0.05); color: var(--admin-text); }
.admin-sidebar .nav-item.active { background: var(--accent-soft); color: var(--accent-text); }
.admin-sidebar .nav-item svg { width: 18px; height: 18px; flex-shrink: 0; }
.admin-sidebar .sidebar-footer {
  padding: 20px;
  border-top: 1px solid var(--admin-border);
}
.admin-main {
  flex: 1;
  margin-left: 260px;
  padding: 40px 48px;
  max-width: 1400px;
}

/* --- Admin Cards --- */
.stat-card {
  background: var(--admin-bg-card);
  border: 1px solid var(--admin-border);
  border-radius: var(--radius-xl);
  padding: 24px;
}
.stat-card .stat-label {
  font-size: 0.8rem;
  color: var(--admin-text-muted);
  font-weight: 500;
  margin-bottom: 10px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.stat-card .stat-value {
  font-family: 'Outfit', sans-serif;
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--admin-text);
}

/* --- Admin image upload --- */
.upload-zone {
  border: 2px dashed var(--admin-border);
  border-radius: var(--radius-xl);
  padding: 32px;
  text-align: center;
  cursor: pointer;
  transition: all var(--transition);
  background: rgba(255,255,255,0.02);
}
.upload-zone:hover { border-color: var(--accent); background: rgba(168,85,247,0.05); }
.upload-zone.has-image { border-style: solid; padding: 8px; }
.upload-zone img { max-height: 200px; border-radius: var(--radius-lg); margin: 0 auto; }

/* --- Google Auth Button --- */
.btn-google {
  background: #ffffff;
  color: #1f1f1f;
  font-weight: 600;
  border: 1px solid #dadce0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 12px 24px;
  border-radius: var(--radius-xl);
  font-size: 0.95rem;
  cursor: pointer;
  transition: all var(--transition);
  width: 100%;
}
.btn-google:hover { background: #f7f8f8; box-shadow: 0 1px 3px rgba(0,0,0,0.15); }
.btn-google svg { width: 20px; height: 20px; }
.auth-divider {
  display: flex;
  align-items: center;
  gap: 16px;
  margin: 20px 0;
  color: var(--text-muted);
  font-size: 0.85rem;
}
.auth-divider::before, .auth-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border-subtle);
}

/* --- Tabs --- */
.tabs {
  display: flex;
  gap: 0;
  border-bottom: 1px solid var(--border-subtle);
  margin-bottom: 24px;
}
.tab-btn {
  padding: 12px 20px;
  background: transparent;
  color: var(--text-muted);
  font-weight: 500;
  font-size: 0.9rem;
  border: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  transition: all var(--transition);
}
.tab-btn:hover { color: var(--text-primary); }
.tab-btn.active { color: var(--text-primary); border-bottom-color: var(--accent); }

/* --- Toggle Switch --- */
.toggle {
  position: relative;
  width: 44px;
  height: 24px;
  cursor: pointer;
}
.toggle input { display: none; }
.toggle .slider {
  position: absolute; inset: 0;
  background: var(--bg-glass-strong);
  border-radius: var(--radius-full);
  transition: background var(--transition);
}
.toggle .slider::before {
  content: '';
  position: absolute;
  width: 18px; height: 18px;
  border-radius: 50%;
  background: white;
  top: 3px; left: 3px;
  transition: transform var(--transition);
}
.toggle input:checked + .slider { background: var(--accent); }
.toggle input:checked + .slider::before { transform: translateX(20px); }

/* --- Animations --- */
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
@keyframes fadeOut { to { opacity: 0; transform: translateY(-10px); } }
@keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
.fade-in-up { animation: fadeInUp 0.4s ease forwards; }
.stagger-1 { animation-delay: 0.05s; opacity: 0; }
.stagger-2 { animation-delay: 0.1s; opacity: 0; }
.stagger-3 { animation-delay: 0.15s; opacity: 0; }
.stagger-4 { animation-delay: 0.2s; opacity: 0; }

/* --- Responsive (mobile-first) --- */
@media (max-width: 480px) {
  h1 { font-size: 1.75rem; }
  .container { padding: 0 12px; }
  .event-card { min-width: 220px; }
}
@media (min-width: 768px) {
  .md-grid-2 { grid-template-columns: repeat(2, 1fr); }
  .md-grid-3 { grid-template-columns: repeat(3, 1fr); }
  .md-grid-4 { grid-template-columns: repeat(4, 1fr); }
  .container { max-width: 720px; }
}
@media (min-width: 1024px) {
  .lg-grid-3 { grid-template-columns: repeat(3, 1fr); }
  .lg-grid-4 { grid-template-columns: repeat(4, 1fr); }
  .container { max-width: 960px; }
  /* Desktop: wider event cards */
  .event-card { min-width: 280px; }
  /* Desktop: homepage side-by-side */
  .desktop-grid-events { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
}

/* --- Admin Mobile Sidebar --- */
.mobile-menu-toggle {
  display: none;
  position: fixed;
  top: 12px; left: 12px;
  z-index: 60;
  width: 44px; height: 44px;
  background: var(--admin-bg-card);
  border: 1px solid var(--admin-border);
  border-radius: var(--radius-md);
  color: var(--admin-text);
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.sidebar-backdrop {
  display: none;
  position: fixed; inset: 0;
  background: rgba(0,0,0,0.6);
  z-index: 25;
}
.sidebar-backdrop.active { display: block; }

@media (max-width: 1023px) {
  .admin-sidebar {
    transform: translateX(-100%);
    transition: transform 0.3s ease;
    z-index: 35;
  }
  .admin-sidebar.open { transform: translateX(0); }
  .admin-main { margin-left: 0; padding: 20px; padding-top: 70px; }
  .mobile-menu-toggle { display: flex; }
  .tabs { overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; }
  .tabs::-webkit-scrollbar { display: none; }
  .tab-btn { white-space: nowrap; font-size: 0.85rem; padding: 10px 16px; }
}

/* --- Client Pages Desktop Adaptation --- */
@media (min-width: 768px) {
  .bottom-nav {
    max-width: 480px;
    left: 50%;
    transform: translateX(-50%);
    border-radius: var(--radius-2xl) var(--radius-2xl) 0 0;
    border-left: 1px solid var(--border-subtle);
    border-right: 1px solid var(--border-subtle);
  }
  .event-hero { max-height: 400px; }
  .auth-box { max-width: 440px; }
  /* Tier cards in grid on desktop */
  .tier-grid-desktop { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
}
@media (min-width: 1200px) {
  .container { max-width: 560px; }
  /* Event page: content beside hero */
  .event-desktop-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; max-width: 1100px; margin: 0 auto; }
}

/* Scrollbar hiding for all scroll containers */
.no-scrollbar { scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }

/* Divider */
.divider { height: 1px; background: var(--border-subtle); margin: 24px 0; }

/* Empty state */
.empty-state {
  text-align: center;
  padding: 48px 24px;
  color: var(--text-muted);
}
.empty-state svg { width: 48px; height: 48px; margin: 0 auto 16px; opacity: 0.3; }
.empty-state p { font-size: 0.95rem; }

/* ============================================
   RESPONSIVE DESIGN - Mobile First
   ============================================ */

/* === MOBILE (< 480px) === */
@media (max-width: 479px) {
  html { font-size: 14px; }
  .container { padding: 0 12px; }
  .page-header { padding: 12px; }
  .logo { font-size: 1.5rem; }
  
  h1 { font-size: 1.5rem; }
  h2 { font-size: 1.1rem; }
  .text-2xl { font-size: 1.25rem; }
  
  .btn { padding: 10px 18px; font-size: 0.9rem; }
  .btn-lg { padding: 14px 24px; }
  
  .event-card { min-width: 220px; max-width: 240px; }
  .event-card .event-title { font-size: 0.95rem; }
  
  .event-list-card { padding: 10px; gap: 10px; }
  .event-list-card .thumb { width: 70px; height: 70px; }
  .event-list-card .info .title { font-size: 0.9rem; }
  
  .bottom-nav a { padding: 6px 12px; font-size: 0.65rem; }
  .bottom-nav a svg { width: 20px; height: 20px; }
  
  .filter-pills { gap: 6px; }
  .pill { padding: 6px 14px; font-size: 0.8rem; }
  
  .auth-box { padding: 0 8px; }
  .auth-tabs { margin-bottom: 20px; }
  .auth-tab { padding: 12px; font-size: 0.9rem; }
  
  .grid-cols-2 { grid-template-columns: 1fr; }
  
  /* Event detail page */
  .event-hero { max-height: 250px; }
  .tier-card { padding: 12px; }
  .info-pill { padding: 10px 14px; font-size: 0.85rem; }
  
  /* Admin pages */
  .stat-card { padding: 16px; }
  .stat-value { font-size: 1.5rem; }
}

/* === TABLET (480px - 767px) === */
@media (min-width: 480px) and (max-width: 767px) {
  .container { max-width: 100%; padding: 0 20px; }
  
  .event-card { min-width: 240px; max-width: 260px; }
  
  .grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
  
  .event-hero { max-height: 320px; }
  
  .auth-box { max-width: 380px; }
}

/* === TABLET LANDSCAPE / SMALL DESKTOP (768px - 1023px) === */
@media (min-width: 768px) and (max-width: 1023px) {
  .container { max-width: 720px; }
  .container-wide { padding: 0 32px; }
  
  /* 2 column grids */
  .md-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
  .md-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  
  /* Homepage event grid */
  .scroll-h.desktop-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    overflow: visible;
  }
  
  .event-card { min-width: unset; max-width: unset; }
  
  /* Event detail */
  .tier-grid-desktop { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
}

/* === DESKTOP (1024px+) === */
@media (min-width: 1024px) {
  .container { max-width: 560px; }
  .container-wide { max-width: 1280px; padding: 0 40px; }
  
  /* Grid utilities */
  .lg-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
  .lg-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .lg-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
  
  /* Homepage: grid layout */
  .scroll-h.desktop-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    overflow: visible;
  }
  
  .event-card { min-width: unset; max-width: unset; }
  
  /* Event page with sidebar */
  .event-detail-desktop {
    display: grid;
    grid-template-columns: 1fr 400px;
    gap: 40px;
    max-width: 1100px;
    margin: 0 auto;
  }
  
  /* Admin sidebar visible */
  .admin-sidebar { transform: translateX(0); }
  .admin-main { margin-left: 260px; }
}

/* === LARGE DESKTOP (1440px+) === */
@media (min-width: 1440px) {
  .container { max-width: 600px; }
  .container-wide { max-width: 1400px; }
  
  .lg-grid-4 { grid-template-columns: repeat(4, 1fr); }
  
  .stat-card { padding: 28px; }
  .stat-value { font-size: 2.5rem; }
}

/* === TOUCH DEVICE OPTIMIZATIONS === */
@media (hover: none) and (pointer: coarse) {
  .btn:hover { transform: none; }
  .card:hover { background: var(--bg-card); }
  .event-card:hover { transform: none; }
  
  /* Larger touch targets */
  .btn { min-height: 44px; }
  .btn-icon { width: 44px; height: 44px; }
  .input { min-height: 48px; }
  .pill { min-height: 40px; }
  
  /* Better scroll on touch */
  .scroll-h { scroll-padding: 0 16px; }
}

/* === PRINT STYLES === */
@media print {
  .bottom-nav, .admin-sidebar, .btn, .sticky-cta { display: none !important; }
  body { background: white; color: black; }
  .card { border: 1px solid #ddd; }
}

/* === ACCESSIBILITY - Reduced Motion === */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* === LANDSCAPE MODE on Mobile === */
@media (max-height: 500px) and (orientation: landscape) {
  .auth-container { padding: 16px; }
  .auth-box { max-width: 600px; }
  .auth-form { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .auth-form .btn { grid-column: span 2; }
  
  .bottom-nav { padding: 4px 0; }
  .bottom-nav a { padding: 4px 12px; }
  .bottom-nav a span { display: none; }
}


/* === CITY CARDS (Visual Navigation) === */
.city-card {
  flex: 0 0 140px;
  cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
}
.city-card:hover {
  transform: translateY(-4px);
}
.city-card-image {
  width: 140px;
  height: 100px;
  border-radius: var(--radius-lg);
  margin-bottom: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.4);
}
.city-card-name {
  font-size: 0.9rem;
  font-weight: 600;
  text-align: center;
  color: var(--text-primary);
}
