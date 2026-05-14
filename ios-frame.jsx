function Checkout({ order, onPay, onBack }) {
  const [done, setDone] = React.useState(false);
  const subtotal = parseFloat(String(order.total).replace(',','.'));
  const fee = +(subtotal*0.018+0.30).toFixed(2);
  const total = (subtotal+fee).toFixed(2).replace('.',',');
  if (done) return (
    <div className="g-success">
      <div className="g-check"><i data-lucide="check"/></div>
      <h2 className="g-h1">Paiement réussi !</h2>
      <p className="g-body" style={{textAlign:'center'}}>Ton billet est prêt. Présente le QR code à l'entrée.</p>
      <div className="g-row" style={{gap:10,marginTop:18}}>
        <a className="g-btn g-btn-primary" href="#">Voir mes billets</a>
        <a className="g-btn g-btn-secondary" href="#" onClick={(e)=>{e.preventDefault();onBack();}}>Retour à l'accueil</a>
      </div>
    </div>
  );
  return (
    <div className="g-container" style={{padding:'80px 16px 60px',maxWidth:960}}>
      <div className="g-row" style={{gap:12,marginBottom:24,alignItems:'center'}}>
        <button className="g-icon-btn" onClick={onBack}>←</button>
        <h1 style={{fontSize:22,fontWeight:700,fontFamily:'Outfit,Inter',margin:0}}>Paiement sécurisé</h1>
      </div>
      <div className="g-checkout-grid">
        <form onSubmit={(e)=>{e.preventDefault();setTimeout(()=>setDone(true),350);}} className="g-card-pad">
          <h3 className="g-section-title"><i data-lucide="user"/> Informations acheteur</h3>
          <div className="g-fr"><label>Nom complet</label><input className="g-input" defaultValue="Sasha Lefèvre"/></div>
          <div className="g-fr"><label>Email</label><input className="g-input" defaultValue="sasha@gmail.com"/></div>
          <div className="g-fr"><label>Téléphone</label><input className="g-input" defaultValue="06 12 34 56 78"/></div>
          <div className="g-fr"><label>Date de naissance</label>
            <div style={{display:'grid',gridTemplateColumns:'70px 70px 1fr',gap:8}}>
              <input className="g-input" defaultValue="14" style={{textAlign:'center'}}/>
              <input className="g-input" defaultValue="03" style={{textAlign:'center'}}/>
              <input className="g-input" defaultValue="2001" style={{textAlign:'center'}}/>
            </div>
          </div>
          <button className="g-btn g-btn-primary g-btn-lg" style={{width:'100%',marginTop:18}}>Payer maintenant</button>
        </form>
        <aside className="g-card-pad" style={{position:'sticky',top:80}}>
          <h3 className="g-section-title"><i data-lucide="receipt"/> Récapitulatif</h3>
          <div className="g-sumrow"><span>Événement</span><span>{order.event}</span></div>
          <div className="g-sumrow"><span>Billet</span><span>{order.tier.name}</span></div>
          <div className="g-sumrow"><span>Quantité</span><span>{order.qty}</span></div>
          <div className="g-sumrow g-sep"><span>Sous-total</span><span>{order.total} €</span></div>
          <div className="g-sumrow g-fee"><span>Frais (1.8% + 0,30 €)</span><span>{fee.toFixed(2).replace('.',',')} €</span></div>
          <div className="g-sumrow g-total-row"><span>Total</span><span className="g-total-val">{total} €</span></div>
          <div className="g-fee-notice"><i data-lucide="lightbulb"/> Les frais de service couvrent la billetterie sécurisée, le QR code et la protection acheteur.</div>
        </aside>
      </div>
    </div>
  );
}
window.Checkout = Checkout;