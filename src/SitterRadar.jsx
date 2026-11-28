import { useState } from "react";
import "./SitterRadar.css";

const KAMP_LINTFORT_CENTER = { lat: 51.5036, lng: 6.5466 };
const MAX_RADIUS_KM = 15;

const toRad = (deg) => (deg * Math.PI) / 180;

function distanceKm(a, b) {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function bearingRad(a, b) {
  const y = Math.sin(toRad(b.lng - a.lng)) * Math.cos(toRad(b.lat));
  const x = Math.cos(toRad(a.lat)) * Math.sin(toRad(b.lat)) - Math.sin(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.cos(toRad(b.lng - a.lng));
  return Math.atan2(y, x);
}

const formatKm = (km) => (km < 1 ? `${Math.round(km * 1000)} m` : `${km.toLocaleString("de-DE", { maximumFractionDigits: 1 })} km`);

export default function SitterRadar({ sitters }) {
  const [status, setStatus] = useState("idle");
  const [position, setPosition] = useState(null);
  const [isDemo, setIsDemo] = useState(false);

  const locate = () => {
    if (!("geolocation" in navigator)) {
      setStatus("unsupported");
      return;
    }
    setStatus("locating");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPosition({ lat: coords.latitude, lng: coords.longitude, accuracy: coords.accuracy });
        setIsDemo(false);
        setStatus("found");
      },
      (error) => setStatus(error.code === error.PERMISSION_DENIED ? "denied" : "error"),
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
    );
  };

  const useDemo = () => {
    setPosition({ ...KAMP_LINTFORT_CENTER, accuracy: null });
    setIsDemo(true);
    setStatus("found");
  };

  const range = MAX_RADIUS_KM;
  const results = position
    ? sitters
        .map((sitter) => ({ ...sitter, distance: distanceKm(position, sitter), bearing: bearingRad(position, sitter) }))
        .filter((sitter) => sitter.distance <= range)
        .sort((a, b) => a.distance - b.distance)
    : [];
  const outsideArea = position && !isDemo && distanceKm(position, KAMP_LINTFORT_CENTER) > range;

  const messages = {
    idle: `Erlaube den Standortzugriff und wir zeigen dir alle Sitter in Kamp-Lintfort und Umgebung (bis ${range} km).`,
    locating: "Radar sucht deinen Standort …",
    denied: "Standortzugriff wurde abgelehnt. Du kannst ihn in den Browser-Einstellungen erlauben oder Kamp-Lintfort als Startpunkt nutzen.",
    error: "Dein Standort konnte gerade nicht ermittelt werden. Versuch es erneut oder nutze Kamp-Lintfort.",
    unsupported: "Dein Browser unterstützt keine Standortbestimmung. Nutze Kamp-Lintfort als Startpunkt.",
    found: isDemo
      ? `Startpunkt: Kamp-Lintfort · ${results.length} Sitter im Umkreis von ${range} km`
      : outsideArea
        ? `Du bist außerhalb unseres Gebiets. Wir sind aktuell nur in Kamp-Lintfort und bis ${range} km Umkreis unterwegs.`
        : `Standort gefunden${position?.accuracy ? ` (Genauigkeit ca. ${formatKm(position.accuracy / 1000)})` : ""} · ${results.length} Sitter im Umkreis von ${range} km`,
  };

  return (
    <section className="section radar-section" id="radar" aria-labelledby="radar-title">
      <div className="section-heading">
        <span>SCHNÜFFEL-RADAR</span>
        <h2 id="radar-title">Wer ist gerade in deiner Nähe?</h2>
      </div>

      <div className="radar-layout">
        <div className={`radar${status === "locating" ? " is-scanning" : ""}${status === "found" ? " is-found" : ""}`} role="img" aria-label={status === "found" ? `Radar mit ${results.length} Sittern im Umkreis von ${formatKm(range)}` : "Radar, noch kein Standort"}>
          <div className="radar-ring ring-1" />
          <div className="radar-ring ring-2" />
          <div className="radar-ring ring-3" />
          <div className="radar-axis axis-h" />
          <div className="radar-axis axis-v" />
          <div className="radar-sweep" />
          <span className="radar-north" aria-hidden="true">N</span>
          <div className="radar-you" aria-hidden="true"><span>Du</span></div>
          {results.map((sitter, index) => {
            const r = Math.min(sitter.distance / range, 1) * 46;
            return (
              <div
                key={sitter.name}
                className="radar-blip"
                style={{
                  left: `${50 + Math.sin(sitter.bearing) * r}%`,
                  top: `${50 - Math.cos(sitter.bearing) * r}%`,
                  background: sitter.color,
                  animationDelay: `${index * 0.15}s`,
                }}
                aria-hidden="true"
              >
                <span>{sitter.image}</span>
              </div>
            );
          })}
          {status === "found" && <span className="radar-range">Radius {formatKm(range)}</span>}
        </div>

        <div className="radar-panel">
          <p className="radar-status" aria-live="polite">{messages[status]}</p>
          <div className="radar-actions">
            <button type="button" className="radar-button" onClick={locate} disabled={status === "locating"}>
              {status === "locating" ? "Suche läuft …" : status === "found" && !isDemo ? "Standort aktualisieren" : "Meinen Standort finden"}
            </button>
            {status !== "locating" && (status !== "found" || !isDemo) && (
              <button type="button" className="radar-link" onClick={useDemo}>Kamp-Lintfort nutzen</button>
            )}
          </div>

          {results.length > 0 && (
            <ol className="radar-list">
              {results.map((sitter) => (
                <li key={sitter.name}>
                  <span className="radar-dot" style={{ background: sitter.color }} aria-hidden="true">{sitter.image}</span>
                  <span className="radar-name"><strong>{sitter.name}</strong><small>{sitter.place} · {sitter.demo ? "Demo-Profil" : `★ ${sitter.rating}`}</small></span>
                  <span className="radar-distance">{formatKm(sitter.distance)}</span>
                </li>
              ))}
            </ol>
          )}
          <p className="radar-note">Dein Standort wird nur in deinem Browser berechnet und nicht gespeichert.</p>
        </div>
      </div>
    </section>
  );
}
