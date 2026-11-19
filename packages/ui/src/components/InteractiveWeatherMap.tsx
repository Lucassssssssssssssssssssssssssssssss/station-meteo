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

/**
 * InteractiveWeatherMap component rendering Leaflet map via WebView for mobile.
 */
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
    .station-pin {
      display: flex; flex-direction: column; align-items: center;
      font-family: -apple-system, BlinkMacSystemFont, sans-serif; white-space: nowrap;
    }
    .station-pill {
      display: flex; flex-direction: column; align-items: center;
      background: rgba(255,255,255,0.95); border: 1px solid rgba(20,32,57,0.08);
      border-radius: 12px; padding: 4px 10px; box-shadow: 0 4px 12px rgba(20,32,57,0.12);
    }
    .station-pill strong { font-size: 11px; color: #142039; line-height: 1.2; }
    .station-pill small { font-size: 10px; color: #5b6b82; margin-top: 1px; }
    .station-dot {
      width: 6px; height: 6px; border-radius: 999px; background: #142039; margin-top: 3px;
    }
    .active-pin {
      display: flex; align-items: center; gap: 6px;
      font-family: -apple-system, BlinkMacSystemFont, sans-serif; white-space: nowrap;
    }
    .active-badge {
      display: flex; flex-direction: column;
      background: rgba(255,255,255,0.96); border: 1px solid rgba(8,124,255,0.2);
      border-radius: 12px; padding: 4px 10px; box-shadow: 0 4px 14px rgba(20,32,57,0.14);
    }
    .active-badge strong { font-size: 11px; color: #142039; line-height: 1.2; }
    .active-badge small { font-size: 10px; color: #5b6b82; margin-top: 1px; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    const stations = ${JSON.stringify(stations)};
    let activeName = "Nevers";
    const map = L.map("map", { zoomControl: false }).setView([47.15, 5.2], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap contributors",
      maxZoom: 19
    }).addTo(map);

    const markers = {};
    function createIcon(st, isActive) {
      if (isActive) {
        return L.divIcon({
          className: "",
          html: '<div class="active-pin">' +
            '<svg width="22" height="22" viewBox="0 0 24 24" fill="none">' +
              '<circle cx="12" cy="12" r="7.5" fill="#ffffff" stroke="#087cff" stroke-width="2.5" />' +
              '<circle cx="12" cy="12" r="2.8" fill="#087cff" />' +
              '<line x1="12" y1="1" x2="12" y2="4.5" stroke="#087cff" stroke-width="2.5" stroke-linecap="round" />' +
              '<line x1="12" y1="19.5" x2="12" y2="23" stroke="#087cff" stroke-width="2.5" stroke-linecap="round" />' +
              '<line x1="1" y1="12" x2="4.5" y2="12" stroke="#087cff" stroke-width="2.5" stroke-linecap="round" />' +
              '<line x1="19.5" y1="12" x2="23" y2="12" stroke="#087cff" stroke-width="2.5" stroke-linecap="round" />' +
            '</svg>' +
            '<div class="active-badge"><strong>' + st.name + '</strong><small>' + st.temperature + '</small></div>' +
          '</div>',
          iconAnchor: [11, 11]
        });
      }
      return L.divIcon({
        className: "",
        html: '<div class="station-pin"><div class="station-pill"><strong>' + st.name + '</strong><small>' + st.temperature + '</small></div><div class="station-dot"></div></div>',
        iconAnchor: [34, 42]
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
      // Ignore non-JSON messages
    }
  };

  return (
    <View className="mx-4 rounded-[28px] border border-white/80 bg-white/80 p-5 shadow-lg">
      <View className="flex-row items-center justify-between">
        <Text className="font-sans text-[20px] font-bold text-[#142039]">Carte</Text>
        <Text className="font-sans text-[12px] text-[#718198]">France</Text>
      </View>

      {/* Interactive Leaflet web map container */}
      <View className="mt-3.5 h-[260px] overflow-hidden rounded-[20px] border border-white/70">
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

      {/* Zoom and recenter controls */}
      <View className="mt-4 flex-row items-center justify-between">
        <View className="flex-row items-center gap-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Dézoomer"
            onPress={zoomOut}
            className="h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/95 shadow-sm active:scale-95"
          >
            <Minus color="#142039" size={14} strokeWidth={2.5} />
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Zoomer"
            onPress={zoomIn}
            className="h-9 w-9 items-center justify-center rounded-full border border-white/80 bg-white/95 shadow-sm active:scale-95"
          >
            <Plus color="#142039" size={14} strokeWidth={2.5} />
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Recentrer"
          onPress={recenter}
          className="flex-row items-center gap-2 rounded-full border border-white/80 bg-white/95 px-4 py-2 shadow-sm active:scale-95"
        >
          <Crosshair color="#087cff" size={15} strokeWidth={2.5} />
          <Text className="font-sans text-[13px] font-semibold text-[#142039]">Recentrer</Text>
        </Pressable>
      </View>
    </View>
  );
}