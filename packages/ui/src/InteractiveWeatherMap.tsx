"use client";

import { useMemo, useRef, useState, type ComponentType, type RefAttributes } from "react";
import { Pressable, Text, View } from "react-native";
import { Crosshair, Minus, Plus } from "lucide-react-native";
import WebViewModule, { type WebViewMessageEvent, type WebViewProps } from "react-native-webview";

const WebView = WebViewModule as unknown as ComponentType<
  WebViewProps & RefAttributes<WebViewModule>
>;

interface Station {
  name: string;
  temperature: string;
  coordinates: [number, number];
}

const stations: Station[] = [
  { name: "Auxerre", temperature: "16 °C", coordinates: [3.57, 47.8] },
  { name: "Nevers", temperature: "19 °C", coordinates: [3.15, 46.99] },
  { name: "Dijon", temperature: "17 °C", coordinates: [5.04, 47.32] },
  { name: "Besançon", temperature: "17 °C", coordinates: [6.02, 47.24] },
  { name: "Vesoul", temperature: "17 °C", coordinates: [6.15, 47.62] },
  { name: "Belfort", temperature: "17 °C", coordinates: [6.86, 47.64] },
  { name: "Mâcon", temperature: "20 °C", coordinates: [4.83, 46.31] },
  { name: "Lons-le-Saunier", temperature: "17 °C", coordinates: [5.55, 46.67] },
];

export default function InteractiveWeatherMap() {
  const webViewRef = useRef<WebViewModule>(null);
  const [selectedStation, setSelectedStation] = useState<Station>(
    stations.find((s) => s.name === "Nevers") ?? stations[0]!
  );

  const leafletHtml = useMemo(
    () => `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    html, body, #map { margin: 0; padding: 0; width: 100%; height: 100%; background: #e8f1f8; }
    .station-pill {
      display: flex; flex-direction: column; align-items: center;
      background: rgba(255,255,255,0.92); border: 1px solid rgba(20,32,57,0.12);
      border-radius: 12px; padding: 3px 8px; box-shadow: 0 3px 10px rgba(0,0,0,0.12);
      font-family: -apple-system, BlinkMacSystemFont, sans-serif; white-space: nowrap;
    }
    .station-pill.active {
      background: #087cff; color: #ffffff; border-color: #ffffff;
    }
    .station-pill strong { font-size: 11px; line-height: 1.2; }
    .station-pill small { font-size: 10px; opacity: 0.85; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    const stations = ${JSON.stringify(stations)};
    let activeName = "Nevers";
    const map = L.map("map", { zoomControl: false }).setView([47.15, 5.2], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap",
      maxZoom: 19
    }).addTo(map);

    const markers = {};
    function createIcon(st, isActive) {
      return L.divIcon({
        className: "",
        html: '<div class="station-pill ' + (isActive ? 'active' : '') + '"><strong>' + st.name + '</strong><small>' + st.temperature + '</small></div>',
        iconAnchor: [30, 18]
      });
    }

    stations.forEach((st) => {
      const m = L.marker([st.coordinates[1], st.coordinates[0]], {
        icon: createIcon(st, st.name === activeName),
        zIndexOffset: st.name === activeName ? 1000 : 0
      }).addTo(map);

      m.on("click", () => {
        activeName = st.name;
        Object.entries(markers).forEach(([name, item]) => {
          item.marker.setIcon(createIcon(item.st, name === activeName));
          item.marker.setZIndexOffset(name === activeName ? 1000 : 0);
        });
        map.flyTo([st.coordinates[1], st.coordinates[0]], 9);
        window.ReactNativeWebView?.postMessage(JSON.stringify(st));
      });

      markers[st.name] = { marker: m, st };
    });

    window.zoomInMap = () => map.zoomIn();
    window.zoomOutMap = () => map.zoomOut();
    window.recenterMap = () => map.flyTo([47.15, 5.2], 7);
  </script>
</body>
</html>`,
    []
  );

  const zoomIn = () => webViewRef.current?.injectJavaScript("window.zoomInMap(); true;");
  const zoomOut = () => webViewRef.current?.injectJavaScript("window.zoomOutMap(); true;");
  const recenter = () => webViewRef.current?.injectJavaScript("window.recenterMap(); true;");

  const handleMessage = (event: WebViewMessageEvent) => {
    try {
      const parsed: unknown = JSON.parse(event.nativeEvent.data);
      if (
        typeof parsed === "object" &&
        parsed !== null &&
        "name" in parsed &&
        typeof parsed.name === "string"
      ) {
        const found = stations.find((s) => s.name === parsed.name);
        if (found) setSelectedStation(found);
      }
    } catch {
      // Ignore les messages non-JSON
    }
  };

  return (
    <View className="mx-5 rounded-[24px] border border-white/60 bg-white/70 p-5 shadow-lg">
      <View className="flex-row items-center justify-between">
        <Text className="font-sans text-[20px] font-bold text-[#142039]">Carte</Text>
        <Text className="font-sans text-[12px] text-[#718198]">
          {selectedStation.name} • {selectedStation.temperature}
        </Text>
      </View>

      {/* Zone de carte interactive */}
      <View className="mt-3 h-[260px] overflow-hidden rounded-[16px] border border-white/50">
        <WebView
          ref={webViewRef}
          originWhitelist={["*"]}
          source={{ html: leafletHtml }}
          style={{ flex: 1, backgroundColor: "transparent" }}
          scrollEnabled={false}
          nestedScrollEnabled
          onMessage={handleMessage}
        />
      </View>

      {/* Boutons Zoom & Recentrer */}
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