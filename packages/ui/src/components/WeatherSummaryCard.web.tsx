import { CloudSun } from "lucide-react";

/**
 * WeatherSummaryCard component displaying real-time weather metrics for web.
 */
export default function WeatherSummaryCard() {
  return (
    <article className="weather-card weather-summary-card" aria-labelledby="weather-summary-title">
      {/* Top: Station name and weather condition icon */}
      <div className="weather-summary-top">
        <h2 id="weather-summary-title">Nevers</h2>
        <CloudSun className="weather-summary-icon" size={86} strokeWidth={1.7} aria-hidden="true" />
      </div>
      {/* Main temperature reading and condition text */}
      <div className="weather-reading">
        <div className="weather-temperature-group"><strong>18,5</strong><span>°C</span></div>
        <p className="weather-condition">Partiellement nuageux</p>
      </div>
      {/* Temperature extremes (min / max) */}
      <div className="weather-extremes">
        <div><span>Minimum</span><strong>11 °C</strong></div>
        <div><span>Maximum</span><strong>21 °C</strong></div>
      </div>
      {/* Atmospheric metrics */}
      <div className="weather-metrics">
        <div><span>Humidité</span><strong>62 %</strong></div>
        <div><span>Vent</span><strong>12 km/h</strong></div>
        <div><span>Pression</span><strong>1014 hPa</strong></div>
      </div>
      {/* Last updated footer */}
      <footer className="weather-card-footer"><span>Dernière mise à jour</span><strong>il y a 2 min</strong></footer>
    </article>
  );
}
