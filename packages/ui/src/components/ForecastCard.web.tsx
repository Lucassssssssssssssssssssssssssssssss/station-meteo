"use client";

import { Cloud, CloudRain, CloudSun, Sun } from "lucide-react";
import { useState } from "react";

const forecast = [
  { date: "01/01", icon: Sun, temperature: "11 / 20 °C" },
  { date: "02/01", icon: CloudSun, temperature: "12 / 21 °C" },
  { date: "03/01", icon: Cloud, temperature: "13 / 22 °C" },
  { date: "04/01", icon: CloudRain, temperature: "12 / 19 °C" },
  { date: "05/01", icon: CloudSun, temperature: "11 / 18 °C" },
  { date: "06/01", icon: CloudSun, temperature: "11 / 18 °C" },
  { date: "07/01", icon: CloudSun, temperature: "11 / 18 °C" },
];

/**
 * ForecastCard component displaying 7-day weather history/forecast for web.
 */
export default function ForecastCard() {
  const [selectedDate, setSelectedDate] = useState(forecast[0].date);

  return (
    <section className="forecast-card" aria-labelledby="forecast-title">
      {/* Section title */}
      <h2 id="forecast-title">Dernières données enregistrées</h2>
      {/* 7-column forecast grid list */}
      <div className="forecast-list">
        {forecast.map(({ date, icon: Icon, temperature }) => (
          <button type="button" className={`forecast-day ${selectedDate === date ? "forecast-day-selected" : ""}`} key={date} aria-pressed={selectedDate === date} onClick={() => setSelectedDate(date)}>
            <time>{date}</time>
            <Icon className="forecast-icon" size={22} strokeWidth={2} aria-hidden="true" />
            <strong>{temperature}</strong>
          </button>
        ))}
      </div>
    </section>
  );
}
