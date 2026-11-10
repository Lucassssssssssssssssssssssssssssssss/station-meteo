export default function Homepage() {
  return (
    <main className="weather-home">
      <nav className="topbar" aria-label="Navigation principale">
        <a className="brand" href="#top" aria-label="Station Météo, accueil">
          <span className="brand-mark" aria-hidden="true">☼</span>
          <span>station<span className="brand-accent">.</span>météo</span>
        </a>
        <div className="topbar-actions">
          <button className="icon-button" type="button" aria-label="Rechercher une ville">⌕</button>
          <button className="profile-button" type="button" aria-label="Ouvrir le profil">JD</button>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Mardi 10 novembre 2026 <span aria-hidden="true">·</span> 09:00</p>
          <h1>Un ciel calme<br /><em>pour commencer.</em></h1>
          <p className="hero-description">La météo locale, lisible en un coup d’œil.<br className="desktop-break" /> Préparez votre journée avec confiance.</p>
          <button className="location-button" type="button"><span aria-hidden="true">⌖</span> Paris, France <span className="chevron" aria-hidden="true">⌄</span></button>
        </div>
        <div className="sun-illustration" aria-label="Ciel dégagé" role="img"><span className="sun-core" /><span className="sun-glow" /></div>
        <div className="temperature-panel">
          <div className="temperature">18<span>°</span></div>
          <div className="temperature-meta"><strong>Ensoleillé</strong><span>Ressenti 17°</span></div>
        </div>
      </section>

      <section className="dashboard-grid" aria-label="Prévisions météo">
        <article className="forecast-card hourly-card">
          <div className="card-heading"><div><p className="card-kicker">Aujourd’hui</p><h2>Prévisions horaires</h2></div><span className="card-icon" aria-hidden="true">◷</span></div>
          <div className="hourly-list">
            <div className="hour active"><span>Maint.</span><b>☼</b><strong>18°</strong></div>
            <div className="hour"><span>11h</span><strong>19°</strong></div>
            <div className="hour"><span>13h</span><strong>20°</strong></div>
            <div className="hour"><span>15h</span><strong>19°</strong></div>
            <div className="hour"><span>17h</span><strong>16°</strong></div>
          </div>
        </article>
        <article className="forecast-card details-card">
          <div className="card-heading"><div><p className="card-kicker">Conditions</p><h2>À savoir</h2></div><span className="card-icon" aria-hidden="true">✦</span></div>
          <div className="details-list"><div><span>Vent</span><strong>12 km/h <small>NE</small></strong></div><div><span>Humidité</span><strong>54%</strong></div><div><span>UV</span><strong>Faible</strong></div></div>
        </article>
      </section>

      <footer className="footer-note"><span className="live-dot" /> Données actualisées il y a 2 min <span className="footer-separator" /> Station Météo <span className="footer-year">2026</span></footer>
    </main>
  );
}
