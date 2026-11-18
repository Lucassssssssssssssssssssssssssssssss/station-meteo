"use client";

import { useEffect, useRef, useState } from "react";

const stations = [
  { name: "Auxerre", temperature: "16 °C", coordinates: [3.57, 47.8] as [number, number] },
  { name: "Nevers", temperature: "19 °C", coordinates: [3.15, 46.99] as [number, number] },
  { name: "Dijon", temperature: "17 °C", coordinates: [5.04, 47.32] as [number, number] },
  { name: "Besançon", temperature: "17 °C", coordinates: [6.02, 47.24] as [number, number] },
  { name: "Vesoul", temperature: "17 °C", coordinates: [6.15, 47.62] as [number, number] },
  { name: "Belfort", temperature: "17 °C", coordinates: [6.86, 47.64] as [number, number] },
  { name: "Mâcon", temperature: "20 °C", coordinates: [4.83, 46.31] as [number, number] },
  { name: "Lons-le-Saunier", temperature: "17 °C", coordinates: [5.55, 46.67] as [number, number] },
];

/**
 * Generate custom HTML DivIcon for Leaflet station markers.
 */
function getStationIcon(L: any, station: typeof stations[0], isActive: boolean) {
  if (isActive) {
    return L.divIcon({
      className: "interactive-weather-map-marker-wrapper is-active",
      html: `
        <div class="interactive-weather-map-active-pin">
          <div class="interactive-weather-map-target">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="7.5" fill="#ffffff" stroke="#007aff" stroke-width="2.5" />
              <circle cx="12" cy="12" r="2.8" fill="#007aff" />
              <line x1="12" y1="1" x2="12" y2="4.5" stroke="#007aff" stroke-width="2.5" stroke-linecap="round" />
              <line x1="12" y1="19.5" x2="12" y2="23" stroke="#007aff" stroke-width="2.5" stroke-linecap="round" />
              <line x1="1" y1="12" x2="4.5" y2="12" stroke="#007aff" stroke-width="2.5" stroke-linecap="round" />
              <line x1="19.5" y1="12" x2="23" y2="12" stroke="#007aff" stroke-width="2.5" stroke-linecap="round" />
            </svg>
          </div>
          <div class="interactive-weather-map-active-badge">
            <strong>${station.name}</strong>
            <small>${station.temperature}</small>
          </div>
        </div>
      `,
      iconAnchor: [11, 11],
    });
  }

  return L.divIcon({
    className: "interactive-weather-map-marker-wrapper",
    html: `
      <div class="interactive-weather-map-station-pin">
        <button type="button" class="interactive-weather-map-marker">
          <strong>${station.name}</strong>
          <small>${station.temperature}</small>
        </button>
        <div class="interactive-weather-map-station-dot"></div>
      </div>
    `,
    iconAnchor: [27, 34],
  });
}

/**
 * InteractiveWeatherMap component rendering Leaflet map for web browsers.
 */
export default function InteractiveWeatherMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const leafletInstanceRef = useRef<any>(null);
  const markersMapRef = useRef<Map<string, { marker: import("leaflet").Marker; station: typeof stations[0] }>>(new Map());
  const [selectedStation, setSelectedStation] = useState(
    stations.find((s) => s.name === "Nevers") || stations[0]
  );

  // Initialize Leaflet map and station markers
  useEffect(() => {
    if (!mapContainer.current) return;

    let isCancelled = false;
    const container = mapContainer.current;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }
    if ((container as any)._leaflet_id) {
      delete (container as any)._leaflet_id;
    }

    import("leaflet")
      .then((leafletModule) => {
        if (isCancelled || !mapContainer.current) return;

        const L = (
          (window as any).L?.map
            ? (window as any).L
            : (leafletModule as any)?.default?.map
              ? (leafletModule as any).default
              : (leafletModule as any)?.map
                ? leafletModule
                : (window as any).L || (leafletModule as any)?.default || leafletModule
        ) as typeof import("leaflet");

        if (!L || typeof L.map !== "function") {
          console.error("Leaflet could not be loaded properly", leafletModule);
          return;
        }

        if ((mapContainer.current as any)._leaflet_id) {
          delete (mapContainer.current as any)._leaflet_id;
        }

        const activeMap = L.map(mapContainer.current, {
          zoomControl: false,
          attributionControl: true,
        }).setView([47.15, 5.2], 7);

        mapRef.current = activeMap;

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "© OpenStreetMap contributors",
          maxZoom: 19,
        }).addTo(activeMap);

        leafletInstanceRef.current = L;
        markersMapRef.current.clear();

        stations.forEach((station) => {
          const isActive = station.name === selectedStation.name;
          const marker = L.marker([station.coordinates[1], station.coordinates[0]], {
            icon: getStationIcon(L, station, isActive),
            zIndexOffset: isActive ? 1000 : 0,
          }).addTo(activeMap);

          marker.on("click", () => {
            setSelectedStation(station);
            activeMap.flyTo([station.coordinates[1], station.coordinates[0]], 9);
          });

          markersMapRef.current.set(station.name, { marker, station });
        });

        requestAnimationFrame(() => {
          if (!isCancelled && mapRef.current) {
            mapRef.current.invalidateSize();
          }
        });
        setTimeout(() => {
          if (!isCancelled && mapRef.current) {
            mapRef.current.invalidateSize();
          }
        }, 200);
      })
      .catch((err) => {
        console.error("Error initializing Leaflet map:", err);
      });

    return () => {
      isCancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      if (container && (container as any)._leaflet_id) {
        delete (container as any)._leaflet_id;
      }
    };
  }, []);

  // Synchronize active marker icon when selected station changes
  useEffect(() => {
    if (!leafletInstanceRef.current || markersMapRef.current.size === 0) return;
    const L = leafletInstanceRef.current;
    markersMapRef.current.forEach(({ marker, station }) => {
      const isActive = station.name === selectedStation.name;
      marker.setIcon(getStationIcon(L, station, isActive));
      marker.setZIndexOffset(isActive ? 1000 : 0);
    });
  }, [selectedStation]);

  const recenter = () => {
    mapRef.current?.flyTo([47.15, 5.2], 7);
  };

  const zoomIn = () => {
    mapRef.current?.zoomIn();
  };

  const zoomOut = () => {
    mapRef.current?.zoomOut();
  };

  return (
    <section className="interactive-weather-map-card" aria-labelledby="map-title">
      {/* Map card title */}
      <div className="interactive-weather-map-heading">
        <h2 id="map-title">Carte</h2>
        <span>France</span>
      </div>
      {/* Leaflet map container */}
      <div className="interactive-weather-map-surface" ref={mapContainer} />
      {/* Map zoom and recenter controls */}
      <div className="interactive-weather-map-footer">
        <div className="interactive-weather-map-zoom-controls">
          <button
            type="button"
            className="interactive-weather-map-zoom-btn"
            onClick={zoomOut}
            aria-label="Dézoomer"
            title="Dézoomer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
          <button
            type="button"
            className="interactive-weather-map-zoom-btn"
            onClick={zoomIn}
            aria-label="Zoomer"
            title="Zoomer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
        <button type="button" className="interactive-weather-map-recenter-btn" onClick={recenter}>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#087cff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="7" />
            <circle cx="12" cy="12" r="2.5" fill="#087cff" />
            <line x1="12" y1="1.5" x2="12" y2="5" />
            <line x1="12" y1="19" x2="12" y2="22.5" />
            <line x1="1.5" y1="12" x2="5" y2="12" />
            <line x1="19" y1="12" x2="22.5" y2="12" />
          </svg>
          <span>Recentrer</span>
        </button>
      </div>
    </section>
  );
}
