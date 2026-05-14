<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>GATE — Admin organisateur</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<script src="https://unpkg.com/lucide@latest/dist/umd/lucide.min.js"></script>
<link rel="stylesheet" href="../../colors_and_type.css">
<style>
  body{margin:0;background:var(--bg-primary);color:var(--text-primary);min-height:100vh;font-family:Inter,sans-serif;}
  body::before{content:'';position:fixed;inset:0;z-index:0;pointer-events:none;background:
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(168,85,247,.12), transparent),
    radial-gradient(ellipse 60% 40% at 100% 100%, rgba(236,72,153,.08), transparent);}
  .a-app{display:flex;min-height:100vh;position:relative;z-index:1;}
  /* Sidebar */
  .a-sidebar{width:260px;background:rgba(10,10,10,.8);backdrop-filter:blur(20px);border-right:1px solid rgba(255,255,255,.06);display:flex;flex-direction:column;position:fixed;left:0;top:0;bottom:0;z-index:100;}
  .a-sb-head{padding:22px;border-bottom:1px solid rgba(255,255,255,.06);display:flex;align-items:center;gap:12px;}
  .a-logo{font-size:22px;font-weight:800;letter-spacing:-.03em;background:linear-gradient(135deg,#a855f7,#ec4899);-webkit-background-clip:text;-webkit-text-fill-color:transparent;}
  .a-pill{padding:3px 10px;background:rgba(168,85,247,.15);border:1px solid rgba(168,85,247,.30);border-radius:9999px;font-size:10px;font-weight:600;color:#a855f7;text-transform:uppercase;letter-spacing:.05em;}
  .a-nav{flex:1;padding:14px;overflow-y:auto;}
  .a-nav-title{padding:10px 14px;font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.10em;color:#52525b;}
  .a-nav-item{display:flex;align-items:center;gap:14px;padding:12px 14px;border-radius:12px;color:#a1a1aa;text-decoration:none;font-size:14px;font-weight:500;margin-bottom:4px;cursor:pointer;}
  .a-nav-item i{width:18px;height:18px;flex-shrink:0;}
  .a-nav-item:hover{color:#fff;background:rgba(255,255,255,.03);}
  .a-nav-item.active{color:#a855f7;background:rgba(168,85,247,.10);border:1px solid rgba(168,85,247,.30);}
  .a-sb-foot{padding:14px;border-top:1px solid rgba(255,255,255,.06);}
  .a-user{display:flex;align-items:center;gap:10px;padding:10px;}
  .a-avatar{width:36px;height:36px;border-radius:10px;background:linear-gradient(135deg,#a855f7,#ec4899);display:flex;align-items:center;justify-content:center;font-weight:700;font-size:14px;}
  .a-user-name{font-size:13px;font-weight:600;}
  .a-user-role{font-size:11px;color:#52525b;}
  /* Main */
  .a-main{margin-left:260px;flex:1;}
  .a-header{display:flex;align-items:center;justify-content:space-between;padding:18px 32px;border-bottom:1px solid rgba(255,255,255,.06);position:sticky;top:0;background:rgba(3,3,3,.85);backdrop-filter:blur(16px);z-index:10;}
  .a-header h1{margin:0;font-size:22px;font-weight:700;letter-spacing:-.02em;}
  .a-content{padding:28px 32px;}
  .g-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:10px 18px;font-size:14px;font-weight:600;border-radius:12px;border:none;cursor:pointer;font-family:inherit;}
  .g-btn-primary{background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;box-shadow:0 0 32px rgba(168,85,247,.30);}
  .g-btn-secondary{background:rgba(255,255,255,.03);color:#fff;border:1px solid rgba(255,255,255,.10);}
  .g-btn-sm{padding:6px 12px;font-size:12px;border-radius:10px;}
  .g-badge{display:inline-flex;padding:4px 10px;border-radius:9999px;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:.03em;}
  .g-badge-success{background:rgba(34,197,94,.15);color:#22c55e;}
  .g-badge-warning{background:rgba(245,158,11,.15);color:#f59e0b;}
  .g-badge-muted{background:rgba(255,255,255,.04);color:#52525b;}
  /* Stats */
  .a-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-bottom:24px;}
  .a-stat{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:16px;padding:20px;}
  .a-stat-icon{width:42px;height:42px;border-radius:12px;background:rgba(168,85,247,.10);border:1px solid rgba(168,85,247,.30);color:#a855f7;display:flex;align-items:center;justify-content:center;margin-bottom:14px;}
  .a-stat-icon i{width:22px;height:22px;}
  .a-stat-value{font-size:28px;font-weight:800;letter-spacing:-.02em;line-height:1;}
  .a-stat-label{margin-top:6px;font-size:12px;color:#a1a1aa;}
  /* Card */
  .a-card{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:16px;padding:20px;margin-bottom:18px;}
  .a-card-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;}
  .a-card-title{font-size:15px;font-weight:700;display:flex;align-items:center;gap:8px;}
  /* Tabs */
  .a-tabs{display:flex;gap:6px;background:rgba(255,255,255,.03);padding:4px;border-radius:12px;width:fit-content;margin-bottom:14px;}
  .a-tab{padding:8px 16px;background:transparent;border:none;color:#a1a1aa;font-size:13px;font-weight:600;border-radius:8px;cursor:pointer;font-family:inherit;}
  .a-tab.active{background:rgba(168,85,247,.20);color:#a855f7;}
  /* Events */
  .a-evlist{display:flex;flex-direction:column;}
  .a-evrow{display:grid;grid-template-columns:48px 1fr auto auto auto;gap:18px;align-items:center;padding:14px 0;border-bottom:1px solid rgba(255,255,255,.04);}
  .a-evrow:last-child{border-bottom:none;}
  .a-evcover{width:48px;height:48px;border-radius:10px;}
  .a-evrow-title{font-size:14px;font-weight:600;}
  .a-evrow-meta{font-size:12px;color:#52525b;margin-top:2px;}
  .a-evrow-stats{display:flex;gap:24px;}
  .a-evrow-num{font-size:16px;font-weight:700;line-height:1;}
  .a-evrow-sub{font-size:10px;color:#52525b;margin-top:2px;}
  /* Quick actions */
  .a-quick{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;}
  .a-quick a{background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);border-radius:14px;padding:18px;text-decoration:none;color:#fff;display:flex;flex-direction:column;align-items:center;gap:10px;transition:.2s;cursor:pointer;}
  .a-quick a:hover{border-color:rgba(168,85,247,.30);transform:translateY(-2px);}
  .a-quick i{width:22px;height:22px;color:#a855f7;}
  .a-quick span{font-size:13px;font-weight:500;}
  /* Bell */
  .a-bell{width:40px;height:40px;border-radius:12px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.06);color:#a1a1aa;display:flex;align-items:center;justify-content:center;cursor:pointer;}
</style>
</head>
<body>
<div id="root"></div>
<script src="https://unpkg.com/react@18.3.1/umd/react.development.js" integrity="sha384-hD6/rw4ppMLGNu3tX5cjIb+uRZ7UkRJ6BPkLpg4hAu/6onKUg4lLsHAs9EBPT82L" crossorigin="anonymous"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js" integrity="sha384-u6aeetuaXnQ38mYT8rp6sbXaQe3NL9t+IBXmnYxwkUI2Hw4bsp2Wvmx4yRQF1uAm" crossorigin="anonymous"></script>
<script src="https://unpkg.com/@babel/standalone@7.29.0/babel.min.js" integrity="sha384-m08KidiNqLdpJqLq95G/LEi8Qvjl/xUYll3QILypMoQ65QorJ9Lvtp2RXYGBFj1y" crossorigin="anonymous"></script>
<script type="text/babel" src="Sidebar.jsx"></script>
<script type="text/babel" src="StatCards.jsx"></script>
<script type="text/babel" src="EventsTable.jsx"></script>
<script type="text/babel">
const STATS = [
  {label:'Événements',icon:'calendar',value:14},
  {label:'Billets vendus',icon:'ticket',value:'1 248'},
  {label:'Chiffre d\'affaires',icon:'dollar-sign',value:'18 432 €'},
  {label:'Taux remplissage',icon:'bar-chart-3',value:'72%'},
];
const EVS = [
  {id:1,title:'Soirée Halloween XXL',date:'Sam 31 Oct',city:'Paris',sold:412,revenue:'5 832',status:'LIVE',c1:'#1a0533',c2:'#0d1117'},
  {id:2,title:'Festival Élektro Sunset',date:'Sam 14 Juin',city:'Marseille',sold:1820,revenue:'52 416',status:'LIVE',c1:'#1a0a2e',c2:'#030303'},
  {id:3,title:'Afterwork Rooftop',date:'Jeu 21 Mai',city:'Bordeaux',sold:0,revenue:'0',status:'DRAFT',c1:'#0d1f2d',c2:'#030303'},
  {id:4,title:'Boum BDE — Rentrée 2025',date:'Jeu 04 Sep',city:'Toulouse',sold:248,revenue:'1 488',status:'ENDED',c1:'#1a1a0a',c2:'#030303'},
];
const TITLES = {overview:'Vue d\'ensemble',events:'Événements',team:'Équipe',finance:'Finance',scanner:'Scanner',org:'Organisation',notify:'Notifications',media:'Galerie médias'};
function App(){
  const [page,setPage]=React.useState('overview');
  React.useEffect(()=>{if(window.lucide)lucide.createIcons();},[page]);
  const overview = (<>
    <StatCards stats={STATS}/>
    <div className="a-card">
      <div className="a-card-head"><div className="a-card-title"><i data-lucide="zap"/> Actions rapides</div></div>
      <div className="a-quick">
        <a><i data-lucide="plus"/><span>Nouvel événement</span></a>
        <a onClick={()=>setPage('scanner')}><i data-lucide="qr-code"/><span>Scanner</span></a>
        <a onClick={()=>setPage('team')}><i data-lucide="users"/><span>Équipe</span></a>
        <a onClick={()=>setPage('finance')}><i data-lucide="banknote"/><span>Demander virement</span></a>
      </div>
    </div>
    <div className="a-card">
      <div className="a-card-head"><div className="a-card-title"><i data-lucide="calendar"/> Événements récents</div><button className="g-btn g-btn-secondary g-btn-sm" onClick={()=>setPage('events')}>Voir tout →</button></div>
      <EventsTable events={EVS}/>
    </div>
  </>);
  const events = (<EventsTable events={EVS}/>);
  const finance = (<>
    <div className="a-stats" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
      <div className="a-stat"><div className="a-stat-icon"><i data-lucide="dollar-sign"/></div><div className="a-stat-value">58 248 €</div><div className="a-stat-label">CA Total</div></div>
      <div className="a-stat"><div className="a-stat-icon"><i data-lucide="check"/></div><div className="a-stat-value">42 100 €</div><div className="a-stat-label">Déjà versé</div></div>
      <div className="a-stat"><div className="a-stat-icon"><i data-lucide="clock"/></div><div className="a-stat-value">16 148 €</div><div className="a-stat-label">Disponible</div></div>
    </div>
    <div className="a-card"><div className="a-card-head"><div className="a-card-title"><i data-lucide="banknote"/> Virements</div><button className="g-btn g-btn-primary g-btn-sm">Demander virement</button></div><p style={{color:'#a1a1aa',fontSize:13,margin:0}}>Les virements sont traités sous 2 jours ouvrés. Frais : aucun.</p></div>
  </>);
  const scanner = (<div className="a-card" style={{textAlign:'center',padding:60}}><div className="a-stat-icon" style={{margin:'0 auto 18px'}}><i data-lucide="qr-code"/></div><h3 style={{margin:'0 0 8px'}}>Scanner les billets</h3><p style={{color:'#a1a1aa',margin:'0 0 18px'}}>Pointe l\'appareil vers le QR code du billet.</p><button className="g-btn g-btn-primary"><i data-lucide="camera"/> Activer la caméra</button></div>);
  const empty = (<div className="a-card" style={{textAlign:'center',padding:60,color:'#a1a1aa'}}>{TITLES[page]} — page suivante.</div>);
  const body = page==='overview'?overview:page==='events'?events:page==='finance'?finance:page==='scanner'?scanner:empty;
  return (<div className="a-app">
    <AdminSidebar active={page} onNav={setPage} user={{name:'Mystère X',role:'Admin'}}/>
    <main className="a-main">
      <header className="a-header">
        <h1>{TITLES[page]}</h1>
        <div style={{display:'flex',gap:10,alignItems:'center'}}>
          <button className="a-bell"><i data-lucide="bell"/></button>
          <button className="g-btn g-btn-primary"><i data-lucide="plus"/> Créer un événement</button>
        </div>
      </header>
      <div className="a-content">{body}</div>
    </main>
  </div>);
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
</script>
</body>
</html>