//for dashboard
import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet.heat";
import { useTheme } from "../utils/theme";

const crimeData = [
  { type: "Murder", area: "Delhi", position: [28.6139, 77.209], cases: 86 },
  { type: "Murder", area: "Kolkata", position: [22.5726, 88.3639], cases: 54 },
  { type: "Robbery", area: "Mumbai", position: [19.076, 72.8777], cases: 194 },
  { type: "Robbery", area: "Bengaluru", position: [12.9716, 77.5946], cases: 137 },
  { type: "Theft", area: "Chennai", position: [13.0827, 80.2707], cases: 324 },
  { type: "Theft", area: "Hyderabad", position: [17.385, 78.4867], cases: 286 },
  { type: "Fraud", area: "Ahmedabad", position: [23.0225, 72.5714], cases: 211 },
  { type: "Fraud", area: "Pune", position: [18.5204, 73.8567], cases: 183 },
  { type: "Assault", area: "Lucknow", position: [26.8467, 80.9462], cases: 145 },
  { type: "Assault", area: "Jaipur", position: [26.9124, 75.7873], cases: 126 },
  { type: "Kidnapping", area: "Patna", position: [25.5941, 85.1376], cases: 142 },
  { type: "Kidnapping", area: "Guwahati", position: [26.1445, 91.7362], cases: 92 },
  { type: "Cyber Crime", area: "Noida", position: [28.5355, 77.391], cases: 268 },
  { type: "Cyber Crime", area: "Kochi", position: [9.9312, 76.2673], cases: 227 },
  { type: "Missing Person", area: "Bhopal", position: [23.2599, 77.4126], cases: 103 },
  { type: "Missing Person", area: "Srinagar", position: [34.0837, 74.7973], cases: 61 },
];

export const crimeMetrics = {
  highRiskRatio: crimeData.filter((crime) => crime.cases >= 200).length / crimeData.length,
  hotspots: new Set(crimeData.map((crime) => crime.area)).size,
};

function HeatLayer({ points }) {
  const map = useMap();
  useEffect(() => {
    let layer;
    let retryTimer;
    let attempts = 0;
    const addLayerWhenReady = () => {
      map.invalidateSize();
      const size = map.getSize();
      if (!size.x || !size.y) {
        attempts += 1;
        if (attempts < 5) retryTimer = setTimeout(addLayerWhenReady, 50);
        return;
      }
      layer = L.heatLayer(points, { radius: 52, blur: 42, maxZoom: 11, minOpacity: 0.42, gradient: { 0.1: "#4b5a69", 0.3: "#718096", 0.52: "#d89e27", 0.75: "#f4b942", 1: "#fff4cf" } }).addTo(map);
    };
    retryTimer = setTimeout(addLayerWhenReady, 50);
    return () => {
      clearTimeout(retryTimer);
      if (layer) map.removeLayer(layer);
    };
  }, [map, points]);
  return null;
}

export default function CrimeRateMap({ crimeType = "All" }) {
  const [theme] = useTheme();
  const filteredData = useMemo(() => crimeData.filter((crime) => crimeType === "All" || crime.type === crimeType), [crimeType]);
  const heatPoints = useMemo(() => filteredData.map((crime) => [...crime.position, crime.cases / 325]), [filteredData]);

  return (
    <section className="flex min-h-0 w-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 shadow-xl shadow-black/20 lg:flex-1">
      <div className="relative aspect-[4/3] min-h-0 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-main)] shadow-inner shadow-black/30 lg:flex-1 lg:aspect-auto">
        <MapContainer
          key={theme}
          center={[22.5, 79]}
          zoom={5}
          minZoom={4}
          className="h-full w-full"
          scrollWheelZoom
          dragging
          touchZoom
          doubleClickZoom
          keyboard
          zoomAnimation
          fadeAnimation
          markerZoomAnimation
          worldCopyJump
        >
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>' url={`https://{s}.basemaps.cartocdn.com/${theme === "dark" ? "dark_all" : "light_all"}/{z}/{x}/{y}{r}.png`} />
          <HeatLayer points={heatPoints} />
        </MapContainer>
        <div className="pointer-events-none absolute bottom-4 left-4 z-[500] rounded-lg border border-[var(--border)] bg-[var(--bg-card)]/95 px-3 py-2 shadow-lg backdrop-blur">
          <p className="mb-1.5 text-xs font-medium text-white">Case concentration</p>
          <div className="h-1.5 w-32 rounded-full bg-[linear-gradient(90deg,#4b5a69,#718096,#d89e27,#f4b942,#fff4cf)]" />
          <div className="mt-1 flex justify-between text-[10px] text-[var(--text-muted)]"><span>Lower</span><span>Higher</span></div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--text-secondary)]">
        <span className="font-medium text-white">Intensity:</span>
        <span className="flex items-center gap-2"><i className="inline-block h-2.5 w-2.5 rounded-full bg-[#64748b]" /> Lower concentration</span>
        <span className="flex items-center gap-2"><i className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent-hover)]" /> Moderate concentration</span>
        <span className="flex items-center gap-2"><i className="inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent)]" /> Higher concentration</span>
        <span className="ml-auto text-xs">Drag to pan · scroll or use + / − to zoom</span>
      </div>
    </section>
  );
}
