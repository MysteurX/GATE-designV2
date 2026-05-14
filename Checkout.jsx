<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<title>GATE — Finance organisateur</title>
<style>
*{box-sizing:border-box;}
body{margin:0;background:#06060a;color:#fff;font-family:Inter,-apple-system,sans-serif;min-height:100vh;}
body::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;
  background:radial-gradient(ellipse 80% 50% at 0% 0%,rgba(168,85,247,.10),transparent 60%),
             radial-gradient(ellipse 60% 40% at 100% 100%,rgba(236,72,153,.08),transparent 60%);}
.app{display:flex;min-height:100vh;position:relative;z-index:1;}
.rail{width:72px;background:rgba(0,0,0,.55);backdrop-filter:blur(24px);border-right:.5px solid rgba(255,255,255,.06);
  display:flex;flex-direction:column;align-items:center;padding:20px 0;position:fixed;left:0;top:0;bottom:0;z-index:50;gap:6px;}
.rail-logo{font-size:22px;font-weight:900;letter-spacing:-.04em;background:linear-gradient(135deg,#a855f7,#ec4899);
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:18px;}
.rib{width:48px;height:48px;border-radius:14px;background:transparent;border:none;color:#71717a;
  display:flex;align-items:center;justify-content:center;cursor:pointer;transition:.15s;position:relative;}
.rib i{width:22px;height:22px;}
.rib:hover{color:#fff;background:rgba(255,255,255,.04);}
.rib.active{color:#a855f7;background:rgba(168,85,247,.14);}
.rib.active::before{content:'';position:absolute;left:-12px;top:10px;bottom:10px;width:3px;background:#a855f7;border-radius:0 3px 3px 0;}
.rail-foot{margin-top:auto;display:flex;flex-direction:column;gap:8px;align-items:center;}
.rail-avatar{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#a855f7,#ec4899);
  display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;}
.main{margin-left:72px;flex:1;padding-bottom:80px;}
.topbar{display:flex;align-items:center;justify-content:space-between;padding:24px 40px 0;}
.crumb{font-size:12px;color:#a1a1aa;letter-spacing:.05em;text-transform:uppercase;font-weight:600;}
.topbtns{display:flex;gap:8px;align-items:center;}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 16px;
  font-size:13px;font-weight:600;border-radius:11px;border:none;cursor:pointer;font-family:inherit;transition:.15s;}
.btn i{width:13px;height:13px;}
.btn-primary{background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;box-shadow:0 4px 18px rgba(168,85,247,.30);}
.btn-primary:hover{transform:translateY(-1px);}
.btn-secondary{background:rgba(255,255,255,.06);color:#fff;border:.5px solid rgba(255,255,255,.10);}
.btn-ghost{background:transparent;color:#a1a1aa;border:.5px solid rgba(255,255,255,.10);}
.pgheader{padding:18px 40px 28px;}
.pgttl{font-size:48px;font-weight:800;letter-spacing:-.025em;line-height:1;margin:0;}
.pgsub{color:#a1a1aa;font-size:15px;margin-top:8px;}
.content{padding:0 40px;}
.grid{display:grid;gap:18px;}
.g4{grid-template-columns:repeat(4,1fr);}
.g2{grid-template-columns:1fr 1fr;}
.stat{background:rgba(255,255,255,.025);border:.5px solid rgba(255,255,255,.07);border-radius:16px;padding:18px 20px;}
.stat .lbl{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#a1a1aa;}
.stat .val{font-size:32px;font-weight:800;letter-spacing:-.025em;line-height:1.05;margin-top:6px;}
.stat .delta{margin-top:5px;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:3px;}
.delta-up{color:#22c55e;} .delta-neu{color:#a1a1aa;}
.delta-up i,.delta-neu i{width:10px;height:10px;}
.card{background:rgba(255,255,255,.025);border:.5px solid rgba(255,255,255,.07);border-radius:20px;overflow:hidden;}
.card-h{padding:18px 22px;border-bottom:.5px solid rgba(255,255,255,.05);display:flex;justify-content:space-between;align-items:center;}
.card-h h3{margin:0;font-size:16px;font-weight:700;}
.card-b{padding:18px 22px;}
.h2{font-size:22px;font-weight:800;letter-spacing:-.02em;margin:28px 0 14px;
  display:flex;justify-content:space-between;align-items:flex-end;}
.h2 a{font-size:12px;color:#a1a1aa;text-decoration:none;font-weight:500;}
.payout-pill{display:inline-flex;align-items:center;gap:5px;padding:5px 11px;border-radius:9999px;
  background:rgba(34,197,94,.12);border:.5px solid rgba(34,197,94,.28);font-size:11px;font-weight:600;color:#22c55e;}
.payout-dot{width:6px;height:6px;border-radius:50%;background:#22c55e;}
.bar{height:6px;border-radius:9999px;background:rgba(255,255,255,.06);overflow:hidden;margin-top:8px;}
.bar-fill{height:100%;border-radius:9999px;background:linear-gradient(90deg,#a855f7,#ec4899);}
.bank-chip{display:flex;align-items:center;gap:10px;padding:14px 16px;
  background:rgba(255,255,255,.03);border:.5px solid rgba(255,255,255,.06);border-radius:12px;}
.bank-chip i{width:18px;height:18px;color:#a855f7;}
.ib{font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:500;}
.tx-row{display:grid;grid-template-columns:28px 1fr 130px 100px 100px;gap:14px;align-items:center;
  padding:13px 0;border-bottom:.5px solid rgba(255,255,255,.04);}
.tx-row:last-child{border-bottom:none;}
.tx-ic{width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;}
.tx-ic i{width:14px;height:14px;}
.tx-nm{font-size:13px;font-weight:600;}
.tx-sub{font-size:11px;color:#a1a1aa;margin-top:2px;}
.amt-pos{font-size:14px;font-weight:700;color:#22c55e;}
.amt-neg{font-size:14px;font-weight:700;color:#f87171;}
.tx-date{font-size:12px;color:#a1a1aa;font-family:'JetBrains Mono',monospace;}
.field{display:flex;flex-direction:column;gap:7px;margin-bottom:16px;}
.field label{font-size:10px;font-weight:600;color:#a1a1aa;text-transform:uppercase;letter-spacing:.08em;}
.input{background:rgba(0,0,0,.45);border:.5px solid rgba(255,255,255,.08);border-radius:10px;
  padding:11px 14px;font-family:inherit;font-size:13px;color:#fff;outline:none;width:100%;}
</style>
</head>
<body>
<div class="app">
  <aside class="rail">
    <div class="rail-logo">G</div>
    <button class="rib"><i data-lucide="layout-dashboard"></i></button>
    <button class="rib"><i data-lucide="calendar"></i></button>
    <button class="rib"><i data-lucide="users"></i></button>
    <button class="rib active"><i data-lucide="banknote"></i></button>
    <button class="rib"><i data-lucide="qr-code"></i></button>
    <button class="rib"><i data-lucide="settings"></i></button>
    <div class="rail-foot"><div class="rail-avatar">M</div></div>
  </aside>

  <main class="main">
    <div class="topbar">
      <div class="crumb">Finance · Mystère X</div>
      <div class="topbtns">
        <button class="btn btn-secondary"><i data-lucide="download"></i> Export PDF</button>
        <button class="btn btn-primary"><i data-lucide="send"></i> Demander un virement</button>
      </div>
    </div>
    <div class="pgheader">
      <div class="pgttl">Finance</div>
      <div class="pgsub">Suivi de ton chiffre d'affaires, commissions et virements. Données synchronisées avec Stripe.</div>
    </div>

    <div class="content">
      <div class="grid g4">
        <div class="stat"><div class="lbl">CA total brut</div><div class="val">75 832 €</div><div class="delta delta-up"><i data-lucide="trending-up"></i> +14 % / mois</div></div>
        <div class="stat"><div class="lbl">Déjà versé</div><div class="val">58 200 €</div><div class="delta delta-up"><i data-lucide="check-circle-2"></i> 4 virements</div></div>
        <div class="stat"><div class="lbl">Disponible</div><div class="val">17 632 €</div><div class="delta delta-neu"><i data-lucide="clock"></i> prochain lundi</div></div>
        <div class="stat"><div class="lbl">Commissions GATE</div><div class="val">2 274 €</div><div class="delta delta-neu">3 % par billet</div></div>
      </div>

      <div class="card" style="margin-top:22px;">
        <div class="card-h"><h3>Prochain virement</h3><span class="payout-pill"><span class="payout-dot"></span> Planifié · lundi 19 mai</span></div>
        <div class="card-b">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center;">
            <div>
              <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#a1a1aa;margin-bottom:8px;">Montant disponible</div>
              <div style="font-size:56px;font-weight:800;letter-spacing:-.03em;line-height:1;background:linear-gradient(135deg,#a855f7,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">17 632 €</div>
              <div style="font-size:12px;color:#a1a1aa;margin-top:10px;">Après déduction des commissions GATE (3 %) et des frais Stripe.</div>
              <div style="margin-top:18px;display:flex;gap:10px;">
                <button class="btn btn-primary"><i data-lucide="send"></i> Virer maintenant</button>
                <button class="btn btn-ghost"><i data-lucide="clock"></i> Attendre lundi</button>
              </div>
            </div>
            <div>
              <div style="font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:#a1a1aa;margin-bottom:10px;">Compte bancaire</div>
              <div class="bank-chip">
                <i data-lucide="landmark"></i>
                <div><div class="ib">FR76 3000 4000 0100 0000 0000 124</div><div style="font-size:11px;color:#a1a1aa;margin-top:3px;">Mystère X · Crédit Agricole</div></div>
                <button class="btn btn-ghost" style="margin-left:auto;padding:6px 10px;"><i data-lucide="edit-3"></i></button>
              </div>
              <div style="margin-top:10px;font-size:12px;color:#a1a1aa;">Frais de virement : gratuit · Délai : 1 jour ouvré</div>
            </div>
          </div>
        </div>
      </div>

      <div class="h2">Revenus par événement</div>
      <div class="card">
        <div class="card-b" style="display:flex;flex-direction:column;gap:18px;">
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#1a0533,#0d1117);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;color:rgba(255,255,255,.20);flex-shrink:0;">H</div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:600;">Halloween XXL</div><div style="font-size:12px;color:#a1a1aa;margin-top:2px;">Salle Wagram · Paris</div><div class="bar"><div class="bar-fill" style="width:78%;"></div></div></div>
            <div style="text-align:right;min-width:80px;"><div style="font-size:16px;font-weight:700;">5 832 €</div><div style="font-size:11px;color:#a1a1aa;">78 % rempli</div></div>
          </div>
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#1a0a2e,#030303);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;color:rgba(255,255,255,.20);flex-shrink:0;">É</div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:600;">Élektro Sunset 2026</div><div style="font-size:12px;color:#a1a1aa;margin-top:2px;">Marseille · 2 jours</div><div class="bar"><div class="bar-fill" style="width:76%;"></div></div></div>
            <div style="text-align:right;min-width:80px;"><div style="font-size:16px;font-weight:700;">48 200 €</div><div style="font-size:11px;color:#a1a1aa;">76 % rempli</div></div>
          </div>
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#0a1628,#0d1117);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;color:rgba(255,255,255,.20);flex-shrink:0;">N</div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:600;">Nuits Acoustiques</div><div style="font-size:12px;color:#a1a1aa;margin-top:2px;">Lyon · Terminé</div><div class="bar"><div class="bar-fill" style="width:100%;"></div></div></div>
            <div style="text-align:right;min-width:80px;"><div style="font-size:16px;font-weight:700;">5 760 €</div><div style="font-size:11px;color:#a1a1aa;">100 % rempli</div></div>
          </div>
          <div style="display:flex;align-items:center;gap:16px;">
            <div style="width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#1a1a0a,#030303);display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;color:rgba(255,255,255,.20);flex-shrink:0;">C</div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:600;">Club Night House Live</div><div style="font-size:12px;color:#a1a1aa;margin-top:2px;">Paris · Terminé</div><div class="bar"><div class="bar-fill" style="width:92%;"></div></div></div>
            <div style="text-align:right;min-width:80px;"><div style="font-size:16px;font-weight:700;">3 456 €</div><div style="font-size:11px;color:#a1a1aa;">92 % rempli</div></div>
          </div>
        </div>
      </div>

      <div class="h2">Historique des transactions</div>
      <div class="card">
        <div class="card-b">
          <div class="tx-row">
            <div class="tx-ic" style="background:rgba(34,197,94,.12);color:#22c55e;"><i data-lucide="banknote"></i></div>
            <div><div class="tx-nm">Virement reçu · Élektro Sunset</div><div class="tx-sub">Stripe vers FR76 •••• 4242</div></div>
            <div class="amt-pos">+12 800 €</div>
            <div class="tx-date">08 mai 2026</div>
            <button class="btn btn-ghost" style="padding:5px 9px;font-size:11px;"><i data-lucide="file-text"></i> Reçu</button>
          </div>
          <div class="tx-row">
            <div class="tx-ic" style="background:rgba(168,85,247,.12);color:#a855f7;"><i data-lucide="ticket"></i></div>
            <div><div class="tx-nm">42 billets vendus · Halloween XXL</div><div class="tx-sub">Standard × 28 · VIP × 14</div></div>
            <div class="amt-pos">+630 €</div>
            <div class="tx-date">07 mai 2026</div>
            <button class="btn btn-ghost" style="padding:5px 9px;font-size:11px;"><i data-lucide="file-text"></i> Reçu</button>
          </div>
          <div class="tx-row">
            <div class="tx-ic" style="background:rgba(239,68,68,.12);color:#f87171;"><i data-lucide="percent"></i></div>
            <div><div class="tx-nm">Commission GATE · 3 %</div><div class="tx-sub">Retenue automatique</div></div>
            <div class="amt-neg">−18,90 €</div>
            <div class="tx-date">07 mai 2026</div>
            <button class="btn btn-ghost" style="padding:5px 9px;font-size:11px;"><i data-lucide="file-text"></i> Reçu</button>
          </div>
          <div class="tx-row">
            <div class="tx-ic" style="background:rgba(34,197,94,.12);color:#22c55e;"><i data-lucide="banknote"></i></div>
            <div><div class="tx-nm">Virement reçu · Nuits Acoustiques</div><div class="tx-sub">Stripe vers FR76 •••• 4242</div></div>
            <div class="amt-pos">+5 618 €</div>
            <div class="tx-date">01 mai 2026</div>
            <button class="btn btn-ghost" style="padding:5px 9px;font-size:11px;"><i data-lucide="file-text"></i> Reçu</button>
          </div>
          <div class="tx-row">
            <div class="tx-ic" style="background:rgba(239,68,68,.12);color:#f87171;"><i data-lucide="refresh-cw"></i></div>
            <div><div class="tx-nm">Remboursement · Emma D.</div><div class="tx-sub">Annulation · billet Standard</div></div>
            <div class="amt-neg">−15 €</div>
            <div class="tx-date">26 avr. 2026</div>
            <button class="btn btn-ghost" style="padding:5px 9px;font-size:11px;"><i data-lucide="file-text"></i> Reçu</button>
          </div>
        </div>
      </div>
    </div>
  </main>
</div>
<script>if(window.lucide)lucide.createIcons();</script>
</body>
</html>
