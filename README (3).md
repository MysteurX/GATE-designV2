<!doctype html>
<html lang="fr"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<link rel="stylesheet" href="../../colors_and_type.css"><title>GATE — Paramètres</title>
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
  .settings-grid{display:grid;grid-template-columns:240px 1fr;gap:28px;}
  .settings-nav{display:flex;flex-direction:column;gap:4px;}
  .settings-nav button{padding:12px 16px;background:transparent;border:none;border-radius:12px;color:#a1a1aa;font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:10px;text-align:left;transition:.15s;letter-spacing:-.01em;}
  .settings-nav button i{width:16px;height:16px;}
  .settings-nav button:hover{color:#fff;background:rgba(255,255,255,.04);}
  .settings-nav button.active{color:#fff;background:rgba(168,85,247,.14);}
  .field{display:flex;flex-direction:column;gap:8px;margin-bottom:18px;}
  .field label{font-size:11px;font-weight:600;color:#a1a1aa;text-transform:uppercase;letter-spacing:.08em;display:flex;justify-content:space-between;}
  .input,.textarea,.select{background:rgba(0,0,0,.40);border:.5px solid rgba(255,255,255,.08);border-radius:12px;padding:13px 16px;font-family:inherit;font-size:14px;color:#fff;outline:none;transition:.15s;width:100%;}
  .input:focus,.textarea:focus,.select:focus{border-color:#a855f7;box-shadow:0 0 0 3px rgba(168,85,247,.18);}
  .textarea{min-height:100px;resize:vertical;line-height:1.55;}
  .toggle-row{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:.5px solid rgba(255,255,255,.05);gap:14px;}
  .toggle-row:last-child{border-bottom:none;}
  .toggle-row .lbl{font-size:14px;font-weight:600;letter-spacing:-.01em;}
  .toggle-row .desc{font-size:12px;color:#a1a1aa;margin-top:3px;line-height:1.4;}
  .switch{position:relative;width:42px;height:24px;background:rgba(255,255,255,.10);border-radius:9999px;cursor:pointer;flex-shrink:0;transition:background .15s;}
  .switch::after{content:'';position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .15s;}
  .switch.on{background:linear-gradient(135deg,#a855f7,#ec4899);}
  .switch.on::after{transform:translateX(18px);}
  .danger-zone{background:rgba(239,68,68,.05);border:.5px solid rgba(239,68,68,.20);border-radius:18px;padding:20px 24px;margin-top:28px;}
  .danger-zone h4{margin:0 0 6px;font-size:16px;font-weight:700;letter-spacing:-.01em;color:#f87171;}
  .danger-zone p{margin:0 0 14px;font-size:13px;color:#a1a1aa;line-height:1.5;}
  .danger-zone .btn{background:rgba(239,68,68,.18);color:#f87171;border:.5px solid rgba(239,68,68,.35);}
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
    <button class="rail-btn"><i data-lucide="qr-code"></i></button>
    <div class="rail-foot">
      <button class="rail-btn active"><i data-lucide="settings"></i></button>
      <div class="rail-avatar">M</div>
    </div>
  </aside>
  <main class="main">
    <div class="topbar">
      <div class="crumb">Paramètres</div>
      <div class="topbtns">
        <button class="btn btn-primary"><i data-lucide="save"></i> Enregistrer</button>
      </div>
    </div>
    <div class="pgheader">
      <div class="pgttl">Paramètres</div>
      <div class="pgsub">Gère ton compte organisateur, tes préférences, paiements et notifications.</div>
    </div>

    <div class="content">
      <div class="settings-grid">
        <nav class="settings-nav">
          <button class="active"><i data-lucide="user"></i> Profil</button>
          <button><i data-lucide="credit-card"></i> Paiements</button>
          <button><i data-lucide="bell"></i> Notifications</button>
          <button><i data-lucide="shield"></i> Sécurité</button>
          <button><i data-lucide="sliders"></i> Préférences</button>
        </nav>

        <div>
          <div class="card">
            <div class="card-h"><h3>Profil organisateur</h3><div class="sub">Ces infos apparaissent sur la page publique de tes événements.</div></div>
            <div class="card-b">
              <div class="field">
                <label>Nom d'organisateur</label>
                <input class="input" value="Mystère X">
              </div>
              <div class="field">
                <label>Email de contact</label>
                <input class="input" type="email" value="contact@mysterex.fr">
              </div>
              <div class="field">
                <label>Bio courte</label>
                <textarea class="textarea">Organisateur d'événements étudiants et soirées à Paris depuis 2022. Spécialisé dans les festivals techno et les nuits house.</textarea>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
                <div class="field"><label>Ville principale</label><input class="input" value="Paris"></div>
                <div class="field"><label>Site web</label><input class="input" value="mysterex.fr"></div>
              </div>
            </div>
          </div>

          <div class="card" style="margin-top:18px;">
            <div class="card-h"><h3>Préférences événements</h3></div>
            <div class="card-b" style="padding:0 24px;">
              <div class="toggle-row">
                <div><div class="lbl">Revente automatiquement activée</div><div class="desc">Sur tous les nouveaux événements par défaut.</div></div>
                <div class="switch on" onclick="this.classList.toggle('on')"></div>
              </div>
              <div class="toggle-row">
                <div><div class="lbl">Alerte FOMO par défaut</div><div class="desc">Affiche « Plus que X places » quand &lt; 15 %.</div></div>
                <div class="switch on" onclick="this.classList.toggle('on')"></div>
              </div>
              <div class="toggle-row">
                <div><div class="lbl">Email récap quotidien</div><div class="desc">Chaque matin à 09:00 · ventes + stats de la veille.</div></div>
                <div class="switch on" onclick="this.classList.toggle('on')"></div>
              </div>
              <div class="toggle-row">
                <div><div class="lbl">Notifications push instantanées</div><div class="desc">Chaque vente en temps réel sur mobile.</div></div>
                <div class="switch" onclick="this.classList.toggle('on')"></div>
              </div>
            </div>
          </div>

          <div class="card" style="margin-top:18px;">
            <div class="card-h"><h3>Paiements Stripe</h3><div class="sub">Connecté · virements hebdomadaires sur FR76 •••• 4242</div></div>
            <div class="card-b">
              <div class="field">
                <label>Compte Stripe connecté</label>
                <div style="display:flex;align-items:center;gap:12px;padding:14px 16px;background:rgba(34,197,94,.08);border:.5px solid rgba(34,197,94,.20);border-radius:12px;">
                  <i data-lucide="check-circle-2" style="width:18px;height:18px;color:#22c55e;"></i>
                  <div style="flex:1;"><div style="font-size:14px;font-weight:600;">acct_1MZQ... · Mystère X</div><div style="font-size:12px;color:#a1a1aa;margin-top:2px;">Dernière synchro il y a 4 min</div></div>
                  <button class="btn btn-ghost">Gérer sur Stripe</button>
                </div>
              </div>
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
                <div class="field"><label>Fréquence virements</label><select class="select"><option>Hebdomadaire (chaque lundi)</option><option>Mensuel (fin du mois)</option></select></div>
                <div class="field"><label>Frais de service GATE</label><input class="input" value="3 % par billet" disabled></div>
              </div>
            </div>
          </div>

          <div class="danger-zone">
            <h4>Zone sensible</h4>
            <p>Supprimer ton compte organisateur est irréversible. Tous tes événements seront archivés et les ventes en attente bloquées.</p>
            <button class="btn"><i data-lucide="trash-2"></i> Supprimer mon compte organisateur</button>
          </div>
        </div>
      </div>
    </div>
  </main>
</div>
<script>if(window.lucide)lucide.createIcons();</script>
</body></html>