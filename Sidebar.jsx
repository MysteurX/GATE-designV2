<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Display</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Outfit:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../colors_and_type.css">
<style>
  html,body{margin:0;padding:0;background:var(--bg-primary);color:var(--text-primary);font-family:var(--font-sans);}
  body{padding:20px;}
  .card-bg{position:fixed;inset:0;z-index:-1;background:
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(168,85,247,0.15), transparent),
    radial-gradient(ellipse 60% 40% at 100% 100%, rgba(236,72,153,0.10), transparent),
    radial-gradient(ellipse 40% 30% at 0% 80%, rgba(59,130,246,0.10), transparent);}
  .row{display:flex;gap:12px;align-items:center;flex-wrap:wrap;}
  .col{display:flex;flex-direction:column;gap:8px;}
  .swatch{display:flex;flex-direction:column;gap:6px;}
  .chip{height:64px;width:100%;border-radius:14px;border:1px solid var(--border-subtle);}
  .lbl{font-size:11px;color:var(--text-secondary);font-family:var(--font-sans);}
  .lbl b{display:block;color:var(--text-primary);font-weight:600;font-size:12px;letter-spacing:-.01em;}
  .lbl code{color:var(--text-muted);font-size:10px;font-family:ui-monospace,Menlo,monospace;}
  .grid{display:grid;gap:12px;}
  .eyebrow{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.10em;color:var(--text-muted);margin-bottom:8px;}
</style></head><body><div class="card-bg"></div>
<div class="col" style="gap:6px;">
  <span class="eyebrow">Display · Inter 800 · clamp(2.5,8vw,5)</span>
  <div style="font-size:56px;font-weight:800;letter-spacing:-.04em;line-height:1;background:linear-gradient(135deg,#a855f7,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">Réserver ton événement</div>
  <span style="color:var(--text-muted);font-size:11px;">.text-display — gradient text-fill, used on hero / wordmark</span>
</div></body></html>