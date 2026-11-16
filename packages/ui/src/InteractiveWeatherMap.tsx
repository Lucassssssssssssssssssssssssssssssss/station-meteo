"use client";

import { useEffect, useRef, useState } from "react";
import { Platform, Pressable, ScrollView, Text, View } from "react-native";
import { Crosshair, MapPin, Minus, Plus } from "lucide-react-native";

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

export default function InteractiveWeatherMap() {
  const mapContainer = useRef<any>(null);
  const mapRef = useRef<any>(null);
  const leafletInstanceRef = useRef<any>(null);
  const markersMapRef = useRef<Map<string, { marker: any; station: typeof stations[0] }>>(new Map());
  const [selectedStation, setSelectedStation] = useState(
    stations.find((s) => s.name === "Nevers") || stations[0]
  );

  useEffect(() => {
    if (Platform.OS !== "web" || !mapContainer.current) return;

    let isCancelled = false;
    const container = mapContainer.current;

    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }
    if (container && container._leaflet_id) {
      delete container._leaflet_id;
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
        );

        if (!L || typeof L.map !== "function") {
          console.error("Leaflet n'a pas pu être chargé correctement", leafletModule);
          return;
        }

        if (container._leaflet_id) {
          delete container._leaflet_id;
        }

        const activeMap = L.map(container, {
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
        console.error("Erreur d'initialisation de la carte:", err);
      });

    return () => {
      isCancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
      if (container && container._leaflet_id) {
        delete container._leaflet_id;
      }
    };
  }, []);

  useEffect(() => {
    if (Platform.OS !== "web" || !leafletInstanceRef.current || markersMapRef.current.size === 0) return;
    const L = leafletInstanceRef.current;
    markersMapRef.current.forEach(({ marker, station }) => {
      const isActive = station.name === selectedStation.name;
      marker.setIcon(getStationIcon(L, station, isActive));
      marker.setZIndexOffset(isActive ? 1000 : 0);
    });
  }, [selectedStation]);

  const recenter = () => {
    if (Platform.OS === "web") {
      mapRef.current?.flyTo([47.15, 5.2], 7);
    } else {
      setSelectedStation(stations[1]);
    }
  };

  const zoomIn = () => {
    if (Platform.OS === "web") {
      mapRef.current?.zoomIn();
    }
  };

  const zoomOut = () => {
    if (Platform.OS === "web") {
      mapRef.current?.zoomOut();
    }
  };

  /* Rendu Web : Carte Leaflet OpenStreetMap */
  if (Platform.OS === "web") {
    return (
      <View className="interactive-weather-map-card" accessibilityRole="region" accessibilityLabel="Carte France">
        <View className="interactive-weather-map-heading">
          <Text className="font-sans text-[20px] font-bold text-[#142039]">Carte</Text>
          <Text className="font-sans text-[12px] text-[#718198]">France</Text>
        </View>

        <View className="interactive-weather-map-surface" ref={mapContainer} />

        <View className="interactive-weather-map-footer">
          <View className="interactive-weather-map-zoom-controls">
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Dézoomer"
              className="interactive-weather-map-zoom-btn web:cursor-pointer"
              onPress={zoomOut}
            >
              <Minus color="#142039" size={14} strokeWidth={2.5} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Zoomer"
              className="interactive-weather-map-zoom-btn web:cursor-pointer"
              onPress={zoomIn}
            >
              <Plus color="#142039" size={14} strokeWidth={2.5} />
            </Pressable>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Recentrer"
            className="interactive-weather-map-recenter-btn web:cursor-pointer"
            onPress={recenter}
          >
            <Crosshair color="#087cff" size={15} strokeWidth={2.5} />
            <Text className="font-sans text-[12px] font-semibold text-[#142039]">Recentrer</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  /* Rendu Mobile : Sélecteur tactile & interactif de stations */
  return (
    <View className="mx-5 rounded-[24px] border border-white/60 bg-white/70 p-5 shadow-lg">
      <View className="flex-row items-center justify-between">
        <Text className="font-sans text-[20px] font-bold text-[#142039]">Carte</Text>
        <Text className="font-sans text-[12px] text-[#718198]">France</Text>
      </View>

      <View className="mt-3 overflow-hidden rounded-[16px] border border-white/50 bg-white/80 p-3.5">
        <View className="flex-row items-center justify-between pb-2">
          <View className="flex-row items-center gap-1.5">
            <View className="h-5 w-5 items-center justify-center rounded-full border-2 border-[#087cff] bg-white">
              <View className="h-1.5 w-1.5 rounded-full bg-[#087cff]" />
            </View>
            <Text className="font-sans text-[12px] font-semibold text-[#142039]">
              Station active : <Text className="font-bold text-[#087cff]">{selectedStation.name}</Text>
            </Text>
          </View>
          <Text className="font-weather text-[14px] font-bold text-[#142039]">
            {selectedStation.temperature}
          </Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2.5 py-1.5">
          {stations.map((station) => {
            const isSelected = station.name === selectedStation.name;
            return (
              <Pressable
                key={station.name}
                onPress={() => setSelectedStation(station)}
                className={
                  isSelected
                    ? "min-w-[92px] items-center rounded-[14px] border-2 border-[#087cff] bg-white p-2.5 shadow-sm"
                    : "min-w-[92px] items-center rounded-[14px] border border-white/60 bg-white/50 p-2.5"
                }
              >
                <View className="flex-row items-center gap-1">
                  {isSelected && <MapPin color="#087cff" size={12} />}
                  <Text className={isSelected ? "font-sans text-[12px] font-bold text-[#142039]" : "font-sans text-[12px] font-medium text-[#142039]"}>
                    {station.name}
                  </Text>
                </View>
                <Text className="font-weather mt-0.5 text-[11px] text-[#718198]">{station.temperature}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <View className="mt-3.5 flex-row items-center justify-between pt-1">
        <View className="flex-row items-center gap-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Dézoomer"
            onPress={zoomOut}
            className="h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-white/85 shadow-sm active:scale-95"
          >
            <Minus color="#142039" size={14} strokeWidth={2.5} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Zoomer"
            onPress={zoomIn}
            className="h-8 w-8 items-center justify-center rounded-full border border-white/60 bg-white/85 shadow-sm active:scale-95"
          >
            <Plus color="#142039" size={14} strokeWidth={2.5} />
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Recentrer"
          onPress={recenter}
          className="flex-row items-center gap-1.5 rounded-full border border-white/60 bg-white/85 px-3.5 py-1.5 shadow-sm active:scale-95"
        >
          <Crosshair color="#087cff" size={14} strokeWidth={2.5} />
          <Text className="font-sans text-[12px] font-semibold text-[#142039]">Recentrer</Text>
        </Pressable>
      </View>
    </View>
  );
}
