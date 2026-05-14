<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Shadows & glow</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<link rel="stylesheet" href="../colors_and_type.css">
<style>
  html,body{margin:0;padding:0;background:var(--bg-primary);color:var(--text-primary);font-family:var(--font-sans);}
  body{padding:20px;}
  .card-bg{position:fixed;inset:0;z-index:-1;background:
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(168,85,247,0.15), transparent),
    radial-gradient(ellipse 60% 40% at 100% 100%, rgba(236,72,153,0.10), transparent);}
  .row{display:flex;gap:12px;align-items:center;flex-wrap:wrap;}
  .col{display:flex;flex-direction:column;gap:8px;}
  .lbl{font-size:11px;color:var(--text-secondary);}
  .lbl b{display:block;color:var(--text-primary);font-weight:600;font-size:12px;}
  .lbl code{color:var(--text-muted);font-size:10px;font-family:ui-monospace,Menlo,monospace;}
  .grid{display:grid;gap:12px;}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 22px;font-size:14px;font-weight:600;border-radius:12px;border:none;cursor:pointer;font-family:inherit;}
  .btn-primary{background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;box-shadow:0 0 40px rgba(168,85,247,0.30);}
  .btn-secondary{background:rgba(255,255,255,0.03);color:#fff;border:1px solid rgba(255,255,255,0.10);backdrop-filter:blur(8px);}
  .btn-ghost{background:transparent;color:#a1a1aa;}
  .btn-lg{padding:14px 28px;font-size:15px;border-radius:16px;}
  .btn-sm{padding:6px 14px;font-size:12px;}
  .input{width:100%;padding:12px 16px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:12px;color:#fff;font-size:14px;font-family:inherit;outline:none;}
  .input.focus{border-color:#a855f7;box-shadow:0 0 0 3px rgba(168,85,247,0.15);}
  .input::placeholder{color:#52525b;}
  .badge{display:inline-flex;align-items:center;padding:4px 10px;border-radius:9999px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.03em;}
  .badge-success{background:rgba(34,197,94,0.15);color:#22c55e;}
  .badge-warning{background:rgba(245,158,11,0.15);color:#f59e0b;}
  .badge-error{background:rgba(239,68,68,0.15);color:#ef4444;}
  .badge-info{background:rgba(59,130,246,0.15);color:#3b82f6;}
  .badge-purple{background:rgba(168,85,247,0.15);color:#a855f7;}
  .card{background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:16px;padding:16px;}
  .ticket-tier{display:flex;justify-content:space-between;align-items:center;padding:14px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:12px;}
  .ticket-tier.selected{border-color:#a855f7;background:rgba(168,85,247,0.10);}
  .ticket-tier h4{font-size:14px;font-weight:600;margin:0;}
  .ticket-tier p{font-size:12px;color:#52525b;margin:2px 0 0;}
  .ticket-price{font-size:18px;font-weight:700;color:#a855f7;}
  .qty{display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,0.03);border-radius:12px;padding:4px;}
  .qty button{width:34px;height:34px;border-radius:8px;background:rgba(255,255,255,0.03);border:none;color:#fff;font-size:16px;cursor:pointer;}
  .qty span{width:32px;text-align:center;font-weight:600;}
  .pill{padding:6px 14px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:9999px;font-size:13px;font-weight:500;color:#a1a1aa;cursor:pointer;}
  .pill.active{background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;border-color:transparent;}
  .icon-btn{width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);color:#a1a1aa;display:flex;align-items:center;justify-content:center;cursor:pointer;}
  .check{width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#a855f7,#ec4899);display:inline-flex;align-items:center;justify-content:center;color:#fff;}
  .lbl-row{display:flex;align-items:center;justify-content:space-between;}
</style></head><body><div class="card-bg"></div>
<div class="grid" style="grid-template-columns:repeat(4,1fr);gap:18px;padding:8px 4px 16px;">
  
    <div class="col" style="align-items:center;gap:8px;">
      <div style="width:80px;height:60px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.06);border-radius:14px;box-shadow:0 2px 8px rgba(0,0,0,0.30);"></div>
      <div class="lbl" style="text-align:center;"><b>sm</b><code>--shadow-sm</code></div>
    </div>
    <div class="col" style="align-items:center;gap:8px;">
      <div style="width:80px;height:60px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.06);border-radius:14px;box-shadow:0 8px 32px rgba(0,0,0,0.40);"></div>
      <div class="lbl" style="text-align:center;"><b>md</b><code>--shadow-md</code></div>
    </div>
    <div class="col" style="align-items:center;gap:8px;">
      <div style="width:80px;height:60px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.06);border-radius:14px;box-shadow:0 16px 64px rgba(0,0,0,0.50);"></div>
      <div class="lbl" style="text-align:center;"><b>lg</b><code>--shadow-lg</code></div>
    </div>
    <div class="col" style="align-items:center;gap:8px;">
      <div style="width:80px;height:60px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.06);border-radius:14px;box-shadow:0 0 40px rgba(168,85,247,0.30);"></div>
      <div class="lbl" style="text-align:center;"><b>glow</b><code>--shadow-glow</code></div>
    </div>
</div><script>if(window.lucide)lucide.createIcons();</script></body></html>