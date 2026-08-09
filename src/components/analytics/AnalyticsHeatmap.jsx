import { useEffect, useState } from "react";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import { FiMaximize2, FiMinimize2 } from "react-icons/fi";
import "leaflet.heat";
import { useTheme } from "../../utils/theme";

const hotspots = [
  { city: "Mumbai", type: "Robbery", count: 324, position: [19.076, 72.8777], intensity: 0.95 },
  { city: "Delhi", type: "Theft", count: 594, position: [28.6139, 77.209], intensity: 1 },
  { city: "Bengaluru", type: "Cyber", count: 538, position: [12.9716, 77.5946], intensity: 0.88 },
  { city: "Kolkata", type: "Kidnapping", count: 183, position: [22.5726, 88.3639], intensity: 0.65 },
  { city: "Chennai", type: "Robbery", count: 276, position: [13.0827, 80.2707], intensity: 0.72 },
];

function HeatLayer({ points, fullscreen }) {
  const map = useMap();
  useEffect(() => {
    const layer = L.heatLayer(points, { radius: 42, blur: 34, minOpacity: 0.4, gradient: { 0.2: "#475569", 0.55: "#D89E27", 0.8: "#F4B942", 1: "#EF4444" } }).addTo(map);
    return () => map.removeLayer(layer);
  }, [map, points]);
  useEffect(() => { setTimeout(() => map.invalidateSize(), 100); }, [map, fullscreen]);
  return null;
}

export default function AnalyticsHeatmap() {
  const [fullscreen, setFullscreen] = useState(false);
  const [theme] = useTheme();
  const points = hotspots.map((spot) => [...spot.position, spot.intensity]);
  return <section className={`rounded-[20px] border border-[var(--border)] bg-[var(--bg-card)] p-5 shadow-xl shadow-black/20 ${fullscreen ? "fixed inset-4 z-[70]" : ""}`}>
    <div className="mb-5 flex items-center justify-between gap-4"><div><h2 className="font-semibold text-white">Crime Heatmap</h2><p className="mt-1 text-sm text-slate-400">Live hotspots and crime marker activity</p></div><button type="button" onClick={() => setFullscreen((value) => !value)} className="rounded-xl border border-[var(--border)] bg-[var(--bg-main)] p-2.5 text-slate-300 transition hover:border-[var(--accent)] hover:text-white" aria-label={fullscreen ? "Exit fullscreen" : "View fullscreen"}>{fullscreen ? <FiMinimize2 /> : <FiMaximize2 />}</button></div>
    <div className={`${fullscreen ? "h-[calc(100%-68px)]" : "h-[470px]"} relative overflow-hidden rounded-2xl border border-[#263041]`}>
      <MapContainer key={theme} center={[22.6, 79.7]} zoom={5} minZoom={4} className="h-full w-full" scrollWheelZoom><TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>' url={`https://{s}.basemaps.cartocdn.com/${theme === "dark" ? "dark_all" : "light_all"}/{z}/{x}/{y}{r}.png`} /><HeatLayer points={points} fullscreen={fullscreen} />{hotspots.map((spot) => <CircleMarker key={spot.city} center={spot.position} radius={9} pathOptions={{ className: "enterprise-map-marker", color: "#fff", fillColor: "#F4B942", fillOpacity: 1, weight: 2 }}><Popup><div className="crime-popup"><p className="crime-popup__type">{spot.type} hotspot</p><h3>{spot.city}</h3><p><strong>{spot.count}</strong> aggregated reports</p></div></Popup></CircleMarker>)}</MapContainer>
      <div className="pointer-events-none absolute bottom-4 left-4 z-[500] rounded-xl border border-[var(--border)] bg-[var(--bg-card)]/95 px-3 py-2 text-xs text-slate-300 shadow-lg"><p className="mb-1.5 font-medium text-white">Crime intensity</p><div className="h-1.5 w-32 rounded-full bg-[linear-gradient(90deg,#475569,#D89E27,#F4B942,#EF4444)]" /><div className="mt-1 flex justify-between text-[10px] text-slate-500"><span>Lower</span><span>Higher</span></div></div>
    </div>
  </section>;
}
