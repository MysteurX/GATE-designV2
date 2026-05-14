<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<link rel="stylesheet" href="../../colors_and_type.css"><title>GATE — Scanner QR</title>
<style>

  *{box-sizing:border-box;}
  body{margin:0;background:#06060a;color:#fff;font-family:Inter,-apple-system,sans-serif;min-height:100vh;}
  body::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:
    radial-gradient(ellipse 80% 50% at 0% 0%,rgba(168,85,247,.10),transparent 60%),
    radial-gradient(ellipse 60% 40% at 100% 100%,rgba(236,72,153,.08),transparent 60%);}
  .app{display:flex;min-height:100vh;position:relative;z-index:1;}
  .rail{width:72px;background:rgba(0,0,0,.55);backdrop-filter:blur(24px);border-right:.5px solid rgba(255,255,255,.06);display:flex;flex-direction:column;align-items:center;padding:20px 0;position:fixed;left:0;top:0;bottom:0;z-index:50;gap:6px;}
  .rail-logo{font-size:22px;font-weight:900;letter-spacing:-.04em;background:linear-gradient(135deg,#a855f7,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:18px;}
  .rail-btn{width:48px;height:48px;border-radius:14px;background:transparent;border:none;color:#71717a;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:.15s;position:relative;}
  .rail-btn i{width:22px;height:22px;}
  .rail-btn:hover{color:#fff;background:rgba(255,255,255,.04);}
  .rail-btn.active{color:#a855f7;background:rgba(168,85,247,.14);}
  .rail-btn.active::before{content:'';position:absolute;left:-12px;top:10px;bottom:10px;width:3px;background:#a855f7;border-radius:0 3px 3px 0;}
  .rail-foot{margin-top:auto;display:flex;flex-direction:column;gap:8px;}
  .rail-avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#a855f7,#ec4899);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;}
  .main{margin-left:72px;flex:1;padding-bottom:60px;}
  .topbar{display:flex;align-items:center;justify-content:space-between;padding:24px 40px 0;}
  .crumb{font-size:12px;color:#a1a1aa;letter-spacing:.05em;text-transform:uppercase;font-weight:600;display:flex;align-items:center;gap:8px;}
  .crumb svg{width:12px;height:12px;opacity:.5;}
  .topbtns{display:flex;gap:10px;align-items:center;}
  .iconbtn{width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.05);border:.5px solid rgba(255,255,255,.08);color:#a1a1aa;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:.15s;}
  .iconbtn:hover{color:#fff;background:rgba(255,255,255,.10);}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 18px;font-size:14px;font-weight:600;border-radius:12px;border:none;cursor:pointer;font-family:inherit;letter-spacing:-.01em;transition:.15s;}
  .btn i{width:14px;height:14px;}
  .btn-primary{background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;box-shadow:0 6px 24px rgba(168,85,247,.30);}
  .btn-primary:hover{transform:translateY(-1px);box-shadow:0 10px 32px rgba(168,85,247,.40);}
  .btn-secondary{background:rgba(255,255,255,.06);color:#fff;border:.5px solid rgba(255,255,255,.10);}
  .btn-secondary:hover{background:rgba(255,255,255,.10);}
  .btn-ghost{background:transparent;color:#a1a1aa;border:.5px solid rgba(255,255,255,.10);}
  .pgheader{padding:18px 40px 28px;}
  .pgttl{font-size:48px;font-weight:800;letter-spacing:-.025em;line-height:1;margin:0;}
  .pgsub{color:#a1a1aa;font-size:15px;margin-top:8px;max-width:640px;}
  .content{padding:0 40px;}
  .grid{display:grid;gap:18px;}
  .card{background:rgba(255,255,255,.03);border:.5px solid rgba(255,255,255,.07);border-radius:20px;overflow:hidden;}
  .card-h{padding:20px 24px;border-bottom:.5px solid rgba(255,255,255,.06);}
  .card-h h3{margin:0;font-size:18px;font-weight:700;letter-spacing:-.015em;display:flex;align-items:center;justify-content:space-between;}
  .card-h .sub{font-size:13px;color:#a1a1aa;margin-top:4px;}
  .card-b{padding:20px 24px;}
  .badge{display:inline-flex;padding:4px 10px;border-radius:9999px;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;}
  .b-live{background:rgba(34,197,94,.15);color:#22c55e;}
  .b-draft{background:rgba(245,158,11,.15);color:#f59e0b;}
  .b-ended{background:rgba(255,255,255,.05);color:#71717a;}
  .scanner-grid{display:grid;grid-template-columns:1fr 400px;gap:24px;align-items:start;}
  .scan-zone{background:rgba(255,255,255,.03);border:.5px solid rgba(255,255,255,.08);border-radius:24px;padding:32px;text-align:center;min-height:560px;display:flex;flex-direction:column;align-items:center;justify-content:center;}
  .scan-frame{width:380px;height:380px;border-radius:24px;background:linear-gradient(135deg,#1a0533,#0d1117);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center;margin-bottom:24px;}
  .scan-frame::before{content:'';position:absolute;inset:0;border:3px solid rgba(168,85,247,.35);border-radius:24px;animation:scanpulse 2s infinite;}
  @keyframes scanpulse{0%,100%{opacity:.5;}50%{opacity:1;}}
  .scan-frame .placeholder{color:#52525b;font-size:15px;font-weight:500;}
  .scan-success{background:rgba(34,197,94,.10);border:.5px solid rgba(34,197,94,.30);border-radius:18px;padding:20px 24px;text-align:center;margin-top:18px;}
  .scan-success .ic{width:56px;height:56px;border-radius:50%;background:rgba(34,197,94,.18);color:#22c55e;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;}
  .scan-success .ic i{width:28px;height:28px;}
  .scan-success .ttl{font-size:18px;font-weight:700;letter-spacing:-.01em;color:#22c55e;}
  .scan-success .sub{font-size:13px;color:#a1a1aa;margin-top:4px;}
  .scan-info{background:rgba(255,255,255,.03);border:.5px solid rgba(255,255,255,.08);border-radius:18px;padding:16px 20px;}
  .scan-info .r{display:flex;justify-content:space-between;align-items:center;padding:10px 0;border-bottom:.5px solid rgba(255,255,255,.05);}
  .scan-info .r:last-child{border-bottom:none;}
  .scan-info .l{font-size:13px;color:#a1a1aa;}
  .scan-info .v{font-size:14px;font-weight:600;}
  .scan-log{background:rgba(255,255,255,.03);border:.5px solid rgba(255,255,255,.08);border-radius:18px;padding:18px 20px;}
  .scan-log h4{margin:0 0 14px;font-size:16px;font-weight:700;letter-spacing:-.01em;}
  .scan-entry{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:.5px solid rgba(255,255,255,.04);}
  .scan-entry:last-child{border-bottom:none;}
  .scan-entry .dot{width:8px;height:8px;border-radius:50%;background:#22c55e;flex-shrink:0;}
  .scan-entry .dot.error{background:#f87171;}
  .scan-entry .nm{font-size:13px;font-weight:600;flex:1;}
  .scan-entry .time{font-size:11px;color:#a1a1aa;}
</style>
</head><body>
<div class="app">
  <aside class="rail">
    <div class="rail-logo">G</div>
    <button class="rail-btn"><i data-lucide="layout-dashboard"></i></button>
    <button class="rail-btn"><i data-lucide="calendar"></i></button>
    <button class="rail-btn"><i data-lucide="ticket"></i></button>
    <button class="rail-btn"><i data-lucide="users"></i></button>
    <button class="rail-btn"><i data-lucide="bar-chart-3"></i></button>
    <button class="rail-btn active"><i data-lucide="qr-code"></i></button>
    <div class="rail-foot">
      <button class="rail-btn"><i data-lucide="settings"></i></button>
      <div class="rail-avatar">M</div>
    </div>
  </aside>
  <main class="main">
    <div class="topbar">
      <div class="crumb">Scanner QR · Halloween XXL</div>
      <div class="topbtns">
        <button class="btn btn-secondary"><i data-lucide="settings"></i> Paramètres</button>
      </div>
    </div>
    <div class="pgheader">
      <div class="pgttl">Scanner de billets</div>
      <div class="pgsub">Pointe la caméra vers le QR code du billet pour valider l'entrée.</div>
    </div>

    <div class="content">
      <div class="scanner-grid">
        <div>
          <div class="scan-zone">
            <div class="scan-frame">
              <div class="placeholder">📷 Caméra inactive · clique sur le bouton ci-dessous</div>
            </div>
            <button class="btn btn-primary" style="padding:16px 28px;font-size:16px;"><i data-lucide="camera"></i> Activer la caméra</button>
            <div class="scan-success" style="display:none;">
              <div class="ic"><i data-lucide="check-circle-2"></i></div>
              <div class="ttl">Billet validé ✓</div>
              <div class="sub">Sasha L. · Standard × 2 · GAT-7421-XX</div>
            </div>
          </div>

          <div class="scan-info" style="margin-top:18px;">
            <div class="r"><div class="l">Scannés ce soir</div><div class="v">412 / 530</div></div>
            <div class="r"><div class="l">Taux de présence</div><div class="v">78 %</div></div>
            <div class="r"><div class="l">Dernière entrée</div><div class="v">il y a 3 min</div></div>
          </div>
        </div>

        <div>
          <div class="scan-log">
            <h4>Derniers scans</h4>
            <div class="scan-entry"><div class="dot"></div><div class="nm">Sasha L. · Standard × 2</div><div class="time">il y a 3 min</div></div>
            <div class="scan-entry"><div class="dot"></div><div class="nm">Maxime R. · VIP + boisson</div><div class="time">il y a 8 min</div></div>
            <div class="scan-entry"><div class="dot"></div><div class="nm">Clara M. · Standard</div><div class="time">il y a 12 min</div></div>
            <div class="scan-entry"><div class="dot error"></div><div class="nm">Emma D. · déjà scanné</div><div class="time">il y a 14 min</div></div>
            <div class="scan-entry"><div class="dot"></div><div class="nm">Jules P. · VIP + boisson</div><div class="time">il y a 18 min</div></div>
            <div class="scan-entry"><div class="dot"></div><div class="nm">Léa G. · Standard × 3</div><div class="time">il y a 22 min</div></div>
            <div class="scan-entry"><div class="dot"></div><div class="nm">Thomas B. · Standard</div><div class="time">il y a 26 min</div></div>
          </div>

          <div class="card" style="margin-top:18px;">
            <div class="card-h"><h3>Raccourcis</h3></div>
            <div class="card-b" style="display:flex;flex-direction:column;gap:8px;">
              <button class="btn btn-secondary" style="width:100%;justify-content:flex-start;"><i data-lucide="user-plus"></i> Entrée manuelle (pas de QR)</button>
              <button class="btn btn-secondary" style="width:100%;justify-content:flex-start;"><i data-lucide="download"></i> Exporter la liste</button>
              <button class="btn btn-secondary" style="width:100%;justify-content:flex-start;"><i data-lucide="refresh-cw"></i> Réinitialiser les scans</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </main>
</div>
<script>if(window.lucide)lucide.createIcons();</script>
</body></html>