<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>GATE — Admin organisateur (v2)</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<link rel="stylesheet" href="../../colors_and_type.css">
<style>
  *{box-sizing:border-box;}
  body{margin:0;background:#000;color:#fff;font-family:Inter,-apple-system,sans-serif;min-height:100vh;}
  body::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:
    radial-gradient(ellipse 60% 40% at 0% 0%, rgba(168,85,247,.06), transparent),
    radial-gradient(ellipse 60% 40% at 100% 100%, rgba(236,72,153,.05), transparent);}
  .app{display:flex;min-height:100vh;position:relative;z-index:1;}
  /* Side rail — minimal */
  .rail{width:72px;background:rgba(0,0,0,.6);backdrop-filter:blur(20px);border-right:.5px solid rgba(255,255,255,.08);display:flex;flex-direction:column;align-items:center;padding:20px 0;position:fixed;left:0;top:0;bottom:0;z-index:50;gap:8px;}
  .rail-logo{font-size:22px;font-weight:900;letter-spacing:-.04em;background:linear-gradient(135deg,#a855f7,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:18px;}
  .rail-btn{width:48px;height:48px;border-radius:14px;background:transparent;border:none;color:#a1a1aa;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:.15s;position:relative;}
  .rail-btn i{width:22px;height:22px;}
  .rail-btn:hover{color:#fff;background:rgba(255,255,255,.06);}
  .rail-btn.active{color:#a855f7;background:rgba(168,85,247,.14);}
  .rail-btn.active::before{content:'';position:absolute;left:-12px;top:8px;bottom:8px;width:3px;background:#a855f7;border-radius:0 3px 3px 0;}
  .rail-foot{margin-top:auto;display:flex;flex-direction:column;gap:8px;}
  .rail-avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#a855f7,#ec4899);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;}
  /* Main */
  .main{margin-left:72px;flex:1;}
  .topbar{display:flex;align-items:center;justify-content:space-between;padding:24px 40px 0;}
  .crumb{font-size:12px;color:#a1a1aa;letter-spacing:.05em;text-transform:uppercase;font-weight:600;}
  .topbtns{display:flex;gap:10px;align-items:center;}
  .iconbtn{width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.05);border:.5px solid rgba(255,255,255,.08);color:#a1a1aa;display:flex;align-items:center;justify-content:center;cursor:pointer;}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 20px;font-size:14px;font-weight:600;border-radius:12px;border:none;cursor:pointer;font-family:inherit;}
  .btn-primary{background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;box-shadow:0 0 32px rgba(168,85,247,.30);}
  .btn-secondary{background:rgba(255,255,255,.05);color:#fff;border:.5px solid rgba(255,255,255,.10);}
  .pgttl{padding:18px 40px 6px;font-size:48px;font-weight:800;letter-spacing:-.025em;line-height:1;}
  .pgsub{padding:0 40px 28px;color:#a1a1aa;font-size:15px;}
  .content{padding:0 40px 60px;}
  .row{display:flex;gap:18px;}
  .grid{display:grid;gap:18px;}
  /* Stats — bigger, typographic */
  .stats{grid-template-columns:repeat(4,1fr);}
  .stat{background:rgba(255,255,255,.03);border:.5px solid rgba(255,255,255,.08);border-radius:18px;padding:20px 22px;}
  .stat .lbl{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#a1a1aa;}
  .stat .val{font-size:36px;font-weight:800;letter-spacing:-.025em;line-height:1.1;margin-top:8px;}
  .stat .delta{margin-top:6px;font-size:12px;font-weight:600;display:inline-flex;align-items:center;gap:3px;}
  .stat .delta.up{color:#22c55e;}
  .stat .delta.dn{color:#f87171;}
  /* Hero card — large feature event */
  .hero{display:grid;grid-template-columns:280px 1fr;gap:24px;background:rgba(255,255,255,.03);border:.5px solid rgba(255,255,255,.08);border-radius:24px;padding:18px;margin:24px 0;align-items:center;}
  .hero-img{aspect-ratio:1/1;border-radius:18px;display:flex;align-items:center;justify-content:center;font-size:120px;font-weight:900;color:rgba(255,255,255,.10);background:linear-gradient(135deg,#1a0533,#0d1117);}
  .hero-eyebrow{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.10em;color:#a855f7;}
  .hero-ttl{font-size:36px;font-weight:800;letter-spacing:-.02em;line-height:1.1;margin:8px 0 12px;}
  .hero-meta{display:flex;gap:24px;flex-wrap:wrap;color:#a1a1aa;font-size:13px;margin-bottom:18px;}
  .hero-meta i{width:14px;height:14px;display:inline-block;vertical-align:-2px;margin-right:4px;}
  .hero-progress{margin:18px 0;}
  .hero-pgbar{height:8px;background:rgba(255,255,255,.06);border-radius:9999px;overflow:hidden;}
  .hero-pgbar .fill{height:100%;background:linear-gradient(90deg,#a855f7,#ec4899);width:78%;border-radius:9999px;}
  .hero-pgmeta{display:flex;justify-content:space-between;font-size:12px;color:#a1a1aa;margin-top:8px;}
  .hero-actions{display:flex;gap:10px;flex-wrap:wrap;}
  /* Section title */
  .h2{font-size:24px;font-weight:800;letter-spacing:-.02em;margin:32px 0 16px;display:flex;justify-content:space-between;align-items:flex-end;}
  .h2 a{font-size:13px;color:#a1a1aa;text-decoration:none;font-weight:500;}
  /* Event cards row */
  .evrow{grid-template-columns:repeat(3,1fr);}
  .evcard{background:rgba(255,255,255,.03);border:.5px solid rgba(255,255,255,.08);border-radius:18px;overflow:hidden;}
  .evcard-img{aspect-ratio:5/3;display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:900;color:rgba(255,255,255,.10);position:relative;}
  .evcard-tag{position:absolute;top:12px;left:12px;padding:4px 10px;border-radius:9999px;background:rgba(0,0,0,.4);backdrop-filter:blur(8px);font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;}
  .evcard-tag.live{color:#22c55e;}
  .evcard-tag.draft{color:#f59e0b;}
  .evcard-tag.ended{color:#71717a;}
  .evcard-body{padding:14px 16px 16px;}
  .evcard-ttl{font-size:16px;font-weight:700;letter-spacing:-.01em;}
  .evcard-meta{font-size:12px;color:#a1a1aa;margin-top:4px;}
  .evcard-foot{display:flex;justify-content:space-between;padding:0 16px 16px;color:#a1a1aa;font-size:12px;}
  .evcard-foot .num{color:#fff;font-weight:700;font-size:14px;letter-spacing:-.01em;}
  /* List style */
  .listcard{background:rgba(255,255,255,.03);border:.5px solid rgba(255,255,255,.08);border-radius:18px;padding:8px 18px;}
  .lrow{display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:.5px solid rgba(255,255,255,.06);}
  .lrow:last-child{border-bottom:none;}
  .lthumb{width:48px;height:48px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-weight:800;color:rgba(255,255,255,.18);font-size:20px;}
  .lmain{flex:1;}
  .ltitle{font-size:14px;font-weight:600;letter-spacing:-.01em;}
  .lsub{font-size:12px;color:#a1a1aa;margin-top:2px;}
  .lstat{text-align:right;}
  .lstat .num{font-size:16px;font-weight:700;letter-spacing:-.01em;}
  .lstat .sub{font-size:11px;color:#a1a1aa;margin-top:2px;}
  .badge{display:inline-flex;padding:3px 9px;border-radius:9999px;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;}
  .b-live{background:rgba(34,197,94,.15);color:#22c55e;}
  .b-draft{background:rgba(245,158,11,.15);color:#f59e0b;}
  .b-ended{background:rgba(255,255,255,.05);color:#71717a;}
</style>
</head>
<body>
<div class="app">
  <aside class="rail">
    <div class="rail-logo">G</div>
    <button class="rail-btn active"><i data-lucide="layout-dashboard"></i></button>
    <button class="rail-btn"><i data-lucide="calendar"></i></button>
    <button class="rail-btn"><i data-lucide="ticket"></i></button>
    <button class="rail-btn"><i data-lucide="users"></i></button>
    <button class="rail-btn"><i data-lucide="bar-chart-3"></i></button>
    <button class="rail-btn"><i data-lucide="qr-code"></i></button>
    <div class="rail-foot">
      <button class="rail-btn"><i data-lucide="settings"></i></button>
      <div class="rail-avatar">M</div>
    </div>
  </aside>
  <main class="main">
    <div class="topbar">
      <div class="crumb">Tableau de bord · Mystère X</div>
      <div class="topbtns">
        <button class="iconbtn"><i data-lucide="search"></i></button>
        <button class="iconbtn"><i data-lucide="bell"></i></button>
        <button class="btn btn-primary"><i data-lucide="plus"></i> Créer un événement</button>
      </div>
    </div>
    <div class="pgttl">Bonsoir, M.</div>
    <div class="pgsub">Voici comment se portent tes événements ce soir.</div>

    <div class="content">
      <!-- Stats -->
      <div class="grid stats">
        <div class="stat"><div class="lbl">Billets vendus</div><div class="val">1 248</div><div class="delta up"><i data-lucide="trending-up" style="width:12px;height:12px;"></i> +14% / 7j</div></div>
        <div class="stat"><div class="lbl">Chiffre d'affaires</div><div class="val">18 432 €</div><div class="delta up"><i data-lucide="trending-up" style="width:12px;height:12px;"></i> +9% / 7j</div></div>
        <div class="stat"><div class="lbl">Taux remplissage</div><div class="val">72 %</div><div class="delta up"><i data-lucide="trending-up" style="width:12px;height:12px;"></i> +3 pts</div></div>
        <div class="stat"><div class="lbl">Événements en ligne</div><div class="val">3</div><div class="delta dn"><i data-lucide="trending-down" style="width:12px;height:12px;"></i> 1 brouillon</div></div>
      </div>

      <!-- Hero -->
      <div class="hero">
        <div class="hero-img">H</div>
        <div>
          <div class="hero-eyebrow">À l'affiche · 2 jours restants</div>
          <div class="hero-ttl">Halloween XXL — Salle Wagram</div>
          <div class="hero-meta">
            <span><i data-lucide="calendar"></i> Sam 31 oct · 22:00</span>
            <span><i data-lucide="map-pin"></i> Paris 17e</span>
            <span><i data-lucide="users"></i> 412 / 530 places</span>
          </div>
          <div class="hero-progress">
            <div class="hero-pgbar"><div class="fill"></div></div>
            <div class="hero-pgmeta"><span>78 % rempli</span><span>5 832 € encaissés</span></div>
          </div>
          <div class="hero-actions">
            <button class="btn btn-primary"><i data-lucide="qr-code"></i> Scanner</button>
            <button class="btn btn-secondary"><i data-lucide="bar-chart-3"></i> Voir le rapport</button>
            <button class="btn btn-secondary"><i data-lucide="share-2"></i> Partager</button>
          </div>
        </div>
      </div>

      <!-- Tes événements -->
      <div class="h2">Tes événements <a href="#">Voir tout →</a></div>
      <div class="grid evrow">
        <div class="evcard">
          <div class="evcard-img" style="background:linear-gradient(135deg,#1a0533,#0d1117);">H<span class="evcard-tag live">● En ligne</span></div>
          <div class="evcard-body"><div class="evcard-ttl">Halloween XXL</div><div class="evcard-meta">Sam 31 oct · Paris</div></div>
          <div class="evcard-foot"><span><span class="num">412</span> vendus</span><span><span class="num">5 832 €</span></span></div>
        </div>
        <div class="evcard">
          <div class="evcard-img" style="background:linear-gradient(135deg,#1a0a2e,#030303);">É<span class="evcard-tag live">● En ligne</span></div>
          <div class="evcard-body"><div class="evcard-ttl">Élektro Sunset 2026</div><div class="evcard-meta">14 juin · Marseille</div></div>
          <div class="evcard-foot"><span><span class="num">1 820</span> vendus</span><span><span class="num">52 416 €</span></span></div>
        </div>
        <div class="evcard">
          <div class="evcard-img" style="background:linear-gradient(135deg,#0d1f2d,#030303);">A<span class="evcard-tag draft">Brouillon</span></div>
          <div class="evcard-body"><div class="evcard-ttl">Afterwork Rooftop</div><div class="evcard-meta">Jeu 21 mai · Bordeaux</div></div>
          <div class="evcard-foot"><span>Pas encore en ligne</span><span><span class="num">—</span></span></div>
        </div>
      </div>

      <!-- Activity / scanner -->
      <div class="row" style="margin-top:32px;">
        <div style="flex:2;">
          <div class="h2">Dernière activité <a href="#">Tout voir →</a></div>
          <div class="listcard">
            <div class="lrow">
              <div class="lthumb" style="background:rgba(168,85,247,.15);"><i data-lucide="qr-code" style="color:#a855f7;width:20px;height:20px;"></i></div>
              <div class="lmain"><div class="ltitle">12 billets scannés à l'entrée</div><div class="lsub">Halloween XXL · il y a 4 min</div></div>
              <span class="badge b-live">Live</span>
            </div>
            <div class="lrow">
              <div class="lthumb" style="background:rgba(34,197,94,.15);"><i data-lucide="ticket" style="color:#22c55e;width:20px;height:20px;"></i></div>
              <div class="lmain"><div class="ltitle">Sasha L. a acheté 2 × Standard</div><div class="lsub">Halloween XXL · 36 € · il y a 18 min</div></div>
              <div class="lstat"><div class="num">+36 €</div></div>
            </div>
            <div class="lrow">
              <div class="lthumb" style="background:rgba(245,158,11,.15);"><i data-lucide="flame" style="color:#f59e0b;width:20px;height:20px;"></i></div>
              <div class="lmain"><div class="ltitle">Tier Standard · plus que 3 places</div><div class="lsub">Halloween XXL · alerte FOMO active</div></div>
              <span class="badge b-draft">Action</span>
            </div>
            <div class="lrow">
              <div class="lthumb" style="background:rgba(34,197,94,.15);"><i data-lucide="banknote" style="color:#22c55e;width:20px;height:20px;"></i></div>
              <div class="lmain"><div class="ltitle">Virement reçu · 4 200 €</div><div class="lsub">Élektro Sunset 2026 · hier 14:21</div></div>
              <div class="lstat"><div class="num">+4 200 €</div></div>
            </div>
          </div>
        </div>
        <div style="flex:1;">
          <div class="h2">Scanner</div>
          <div class="listcard" style="text-align:center;padding:28px 18px;">
            <div style="width:84px;height:84px;border-radius:18px;background:rgba(168,85,247,.10);border:.5px solid rgba(168,85,247,.30);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;color:#a855f7;"><i data-lucide="qr-code" style="width:38px;height:38px;"></i></div>
            <div style="font-size:18px;font-weight:700;letter-spacing:-.01em;margin-bottom:6px;">Prêt à scanner</div>
            <div style="font-size:13px;color:#a1a1aa;margin-bottom:16px;">Pointe l'appareil vers le QR du billet.</div>
            <button class="btn btn-primary" style="width:100%;"><i data-lucide="camera"></i> Activer la caméra</button>
            <div style="margin-top:16px;font-size:11px;color:#52525b;">412 / 530 scannés ce soir</div>
          </div>
        </div>
      </div>

    </div>
  </main>
</div>
<script>if(window.lucide)lucide.createIcons();</script>
</body>
</html>