import { useState } from "react";
import "./App.css";
import SitterRadar from "./SitterRadar";

const services = [
  { icon: "🐕", title: "Tagesbetreuung", text: "Spiel, Kuschelzeit und Auslauf", price: "ab 25 €" },
  { icon: "🌳", title: "Gassi gehen", text: "30 bis 90 Minuten", price: "ab 12 €" },
  { icon: "🌙", title: "Übernachtung", text: "Liebevolle Betreuung zu Hause", price: "ab 35 €" },
];

const sitters = [
  { name: "Mila & Bruno", place: "Kamp-Lintfort", image: "🐶", rating: "4.9", color: "#ffd84d", lat: 51.5088, lng: 6.5402 },
  { name: "Jonas", place: "Moers", image: "🐕", rating: "5.0", color: "#ff8aa1", lat: 51.4516, lng: 6.6408 },
  { name: "Lena", place: "Rheinberg", image: "🐩", rating: "4.8", color: "#77c6ff", lat: 51.5459, lng: 6.6006 },
  { name: "Sophie & Luna", place: "Neukirchen-Vluyn", image: "🦮", rating: "4.9", color: "#b9a8ff", lat: 51.4466, lng: 6.5486 },
  { name: "Katha D.", place: "Kamp-Lintfort", image: "🐾", isNew: true, services: "Tagesbetreuung · Gassi gehen · Übernachtung", color: "#ffd84d", lat: 51.4985, lng: 6.5265 },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <nav className="nav">
        <a className="brand" href="#top" aria-label="PfotenPause Startseite">
          <span className="paw">🐾</span><strong>PfotenPause</strong>
        </a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>☰</button>
        <div className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#services">Angebot</a>
          <a href="#sitters">Sitter</a>
          <a href="#radar">Radar</a>
          <a href="#reviews">Erfahrungen</a>
          <a href="#host">Gastgeberin</a>
          <a className="nav-cta" href="#booking">Betreuung finden</a>
        </div>
      </nav>

      <main id="top">
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">Kamp-Lintfort wartet auf dich 🐾</span>
            <h1>Liebevolle Betreuung für deinen <em>Besten Freund.</em></h1>
            <p>Finde eine geprüfte Bezugsperson in deiner Nähe – für Gassi, Spiel & Kuschelzeit.</p>
            <form className="search-card" onSubmit={(event) => event.preventDefault()}>
              <label><span>Ort</span><input type="text" placeholder="z. B. Kamp-Lintfort" /></label>
              <label><span>Ab wann</span><input type="date" /></label>
              <button type="submit">Sitter finden →</button>
            </form>
            <div className="trust"><div className="avatars"><span>🧑🏽</span><span>👩🏻</span><span>🧔🏽</span></div><span><strong>4,9 von 5</strong><br />von Hundeliebhabern</span></div>
          </div>
          <div className="hero-art" aria-label="Illustration eines glücklichen Hundes">
            <div className="sun">☀</div><div className="dog">🐶</div>
            <div className="badge badge-top">100%<br /><small>verifiziert</small></div>
            <div className="badge badge-bottom">♥<br /><small>mit Herz</small></div>
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-heading"><span>PASSEND FÜR JEDE PFOTE</span><h2>Wie darf dein Hund verwöhnt werden?</h2></div>
          <div className="service-grid">
            {services.map((service) => <article className="service-card" key={service.title}><div className="service-icon">{service.icon}</div><h3>{service.title}</h3><p>{service.text}</p><strong>{service.price}</strong></article>)}
          </div>
        </section>

        <section className="section sitter-section" id="sitters">
          <div className="section-heading"><span>LIEBE AUF DEN ERSTEN WUFF</span><h2>Beliebte Sitter in deiner Nähe</h2></div>
          <div className="sitter-grid">
            {sitters.map((sitter) => <article className="sitter-card" key={sitter.name}><div className="sitter-photo" style={{ background: sitter.color }}><span>{sitter.image}</span><b>{sitter.isNew ? "Neu" : `★ ${sitter.rating}`}</b></div><h3>{sitter.name}</h3><p>📍 {sitter.place}</p>{sitter.services && <p className="demo-note">{sitter.services}</p>}<button>Profil ansehen</button></article>)}
          </div>
        </section>

        <SitterRadar sitters={sitters} />

        <section className="booking" id="booking"><div><span>KEINE LEERE LEINE</span><h2>Bereit für den ersten Schnüffel?</h2><p>Sicher buchen. Liebevoll betreuen. Entspannt losziehen.</p></div><a href="mailto:hallo@pfotenpause.de">Jetzt Betreuung planen →</a></section>

        <section className="reviews" id="reviews"><blockquote>„Unsere Luna ist nach dem Kennenlernen sofort auf den Schoß gesprungen. Solch Vertrauen ist unbezahlbar.“</blockquote><p><strong>Sarah & Luna</strong> · zufriedene Kundschaft</p></section>

        <section className="host" id="host" aria-labelledby="host-title">
          <div className="host-avatar" aria-hidden="true">KD</div>
          <div className="host-text">
            <span>DEINE GASTGEBERIN</span>
            <h2 id="host-title">Katharina Deinert</h2>
            <p>Katharina ist die Gastgeberin von PfotenPause und deine Ansprechpartnerin für alle Fragen rund um die Betreuung deines Hundes in Kamp-Lintfort und Umgebung.</p>
            <a href="mailto:hallo@pfotenpause.de">Katharina schreiben →</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} PfotenPause · Gastgeberin: Katharina Deinert · Kamp-Lintfort</p>
      </footer>
    </div>
  );
}
