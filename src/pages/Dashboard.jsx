import { useEffect, useMemo, useState } from "react";
import { Radio } from "lucide-react";
import CrimeRateMap, { crimeMetrics } from "./crimemap";
 //import { crimeMetrics } from "./crimemap";

function generateCases() {
  const statuses = [];
  for (let i = 0; i < 238; i++) statuses.push("active");
  for (let i = 0; i < 412; i++) statuses.push("closed");
  return statuses;
}

const categories = [
  { label: "Murder", color: "bg-red-500" },
  { label: "Robbery", color: "bg-blue-500" },
  { label: "Theft", color: "bg-emerald-500" },
  { label: "Fraud", color: "bg-purple-500" },
  { label: "Assault", color: "bg-orange-500" },
  { label: "Kidnapping", color: "bg-yellow-400" },
  { label: "Cyber Crime", color: "bg-cyan-500" },
  { label: "Missing Person", color: "bg-stone-500" },
];

function StatCard({ label, value, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex flex-1 flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border px-5 py-4 text-center transition-all duration-300 ${
        active
          ? "border border-white/20 bg-[#3e4652] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_8px_20px_-8px_rgba(255,255,255,0.08)]"
          : "border border-white/20 bg-[#282b2f] hover:border-white/10 hover:bg-[#3e4652]"
      }`}
    >
      <span className="flex items-center gap-2">
        <span className={`h-2 w-2 rounded-full transition-all ${active ? "bg-amber-400 shadow-[0_0_10px_2px_rgba(251,191,36,0.6)]" : "bg-stone-600"}`} />
        <span className={`text-sm font-semibold transition-colors ${active ? "text-amber-300" : "text-stone-300 group-hover:text-amber-300"}`}>{label}</span>
      </span>
      <span className="font-mono-data text-2xl font-bold text-white">{value}</span>
    </button>
  );
}

export default function Dashboard() {
  const [view, setView] = useState("active");
  const [crimeType, setCrimeType] = useState("All");
  const [now, setNow] = useState(new Date());
  const cases = useMemo(() => generateCases(), []);
  const activeCount = useMemo(() => cases.filter((caseStatus) => caseStatus === "active").length, [cases]);
  const closedCount = useMemo(() => cases.filter((caseStatus) => caseStatus === "closed").length, [cases]);
  const highRiskCount = useMemo(
    () => Math.min(activeCount, Math.round(activeCount * crimeMetrics.highRiskRatio)),
    [activeCount],
  );

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(timer);
  }, []);

  const timeLabel = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const dateLabel = now.toLocaleDateString([], { weekday: "short", day: "2-digit", month: "short" });
  const statistics = [
    { label: "Active Cases", value: activeCount, active: view === "active", onClick: () => setView("active") },
    { label: "Closed Cases", value: closedCount, active: view === "closed", onClick: () => setView("closed") },
    { label: "High-Risk Cases", value: highRiskCount, active: false },
    { label: "Crime Hotspots", value: crimeMetrics.hotspots, active: false },
  ];

  return (
    <div className="grid h-auto w-full grid-cols-1 gap-6 p-1 text-stone-100 lg:h-full lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap');
        .font-display { font-family: 'Rajdhani', sans-serif; }
        .font-mono-data { font-family: 'JetBrains Mono', monospace; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes livePulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
        .animate-fade-up { animation: fadeUp 0.5s ease-out both; }
        .animate-live { animation: livePulse 1.8s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .animate-fade-up, .animate-live { animation: none !important; } }
      `}</style>

      <section className="flex min-h-0 min-w-0 flex-col gap-6">
        <div className="grid grid-cols-2 gap-3 animate-fade-up lg:grid-cols-4" style={{ animationDelay: "60ms" }}>
          {statistics.map((statistic) => <StatCard key={statistic.label} {...statistic} />)}
        </div>
        <div className="flex min-h-0 animate-fade-up lg:flex-1" style={{ animationDelay: "240ms" }}>
          <CrimeRateMap crimeType={crimeType} />
        </div>
      </section>

      <aside className="flex min-h-0 min-w-0 flex-col gap-6">
        <div className="flex flex-wrap items-center justify-end gap-4 animate-fade-up">
          <div className="flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 px-3 py-1.5 text-sm font-medium text-amber-400">
            <Radio size={14} className="animate-live" /> LIVE
          </div>
          <div className="text-right">
            <div className="font-mono-data text-lg font-semibold text-stone-100">{timeLabel}</div>
            <div className="text-xs text-stone-500">{dateLabel}</div>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 rounded-xl border p-4 animate-fade-up" style={{ background: "var(--bg-hover)", borderColor: "var(--border)", animationDelay: "120ms" }}>
          {categories.map((category) => (
            <button
              key={category.label}
              type="button"
              onClick={() => setCrimeType((current) => current === category.label ? "All" : category.label)}
              className={`flex flex-1 items-center gap-3 rounded-xl border bg-[#282b2f] px-4 py-3 text-left text-sm font-medium transition-all duration-300 ${crimeType === category.label ? "border-amber-500/40 bg-[#3e4652] text-amber-300 shadow-[0_8px_20px_-12px_rgba(251,191,36,0.55)]" : "border-white/5 text-stone-300 shadow-[0_8px_20px_-14px_rgba(0,0,0,0.65)] hover:border-white/10 hover:bg-[#3e4652] hover:text-stone-100 hover:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.75)]"}`}
            >
              <span className={`h-3 w-3 shrink-0 rounded-full ring-4 ring-black/10 ${category.color}`} />
              {category.label}
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
}





// import { useEffect, useMemo, useState } from "react";
// import { Radio } from "lucide-react";
// import { crimeMetrics } from "./crimemap";

// function generateCases() {
//   const statuses = [];
//   for (let i = 0; i < 238; i++) statuses.push("active");
//   for (let i = 0; i < 412; i++) statuses.push("closed");
//   return statuses;
// }

// const categories = [
//   { label: "Murder", color: "bg-red-500" },
//   { label: "Robbery", color: "bg-blue-500" },
//   { label: "Theft", color: "bg-emerald-500" },
//   { label: "Fraud", color: "bg-purple-500" },
//   { label: "Assault", color: "bg-orange-500" },
//   { label: "Kidnapping", color: "bg-yellow-400" },
//   { label: "Cyber Crime", color: "bg-cyan-500" },
//   { label: "Missing Person", color: "bg-stone-500" },
// ];

// function StatCard({ label, value, active, onClick }) {
//   return (
//     <button
//       type="button"
//       onClick={onClick}
//       className={`group relative flex flex-1 flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border px-5 py-4 text-center transition-all duration-300 ${
//         active
//           ? "border border-white/20 bg-[#3e4652] shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_8px_20px_-8px_rgba(255,255,255,0.08)]"
//           : "border border-white/20 bg-[#282b2f] hover:border-white/10 hover:bg-[#3e4652]"
//       }`}
//     >
//       <span className="flex items-center gap-2">
//         <span className={`h-2 w-2 rounded-full transition-all ${active ? "bg-amber-400 shadow-[0_0_10px_2px_rgba(251,191,36,0.6)]" : "bg-stone-600"}`} />
//         <span className={`text-sm font-semibold transition-colors ${active ? "text-amber-300" : "text-stone-300 group-hover:text-amber-300"}`}>{label}</span>
//       </span>
//       <span className="font-mono-data text-2xl font-bold text-white">{value}</span>
//     </button>
//   );
// }

// export default function Dashboard() {
//   const [view, setView] = useState("active");
//   const [crimeType, setCrimeType] = useState("All");
//   const [now, setNow] = useState(new Date());
//   const cases = useMemo(() => generateCases(), []);
//   const activeCount = useMemo(() => cases.filter((caseStatus) => caseStatus === "active").length, [cases]);
//   const closedCount = useMemo(() => cases.filter((caseStatus) => caseStatus === "closed").length, [cases]);
//   const highRiskCount = useMemo(
//     () => Math.min(activeCount, Math.round(activeCount * crimeMetrics.highRiskRatio)),
//     [activeCount],
//   );

//   useEffect(() => {
//     const timer = setInterval(() => setNow(new Date()), 1000 * 30);
//     return () => clearInterval(timer);
//   }, []);

//   const timeLabel = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
//   const dateLabel = now.toLocaleDateString([], { weekday: "short", day: "2-digit", month: "short" });
//   const statistics = [
//     { label: "Active Cases", value: activeCount, active: view === "active", onClick: () => setView("active") },
//     { label: "Closed Cases", value: closedCount, active: view === "closed", onClick: () => setView("closed") },
//     { label: "High-Risk Cases", value: highRiskCount, active: false },
//     { label: "Crime Hotspots", value: crimeMetrics.hotspots, active: false },
//   ];

//   return (
//     <div className="grid h-auto w-full grid-cols-1 gap-6 p-1 text-stone-100 lg:h-full lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] items-start" style={{ fontFamily: "'Inter', sans-serif" }}>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap');
//         .font-display { font-family: 'Rajdhani', sans-serif; }
//         .font-mono-data { font-family: 'JetBrains Mono', monospace; }
//         @keyframes fadeUp { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
//         @keyframes livePulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }
//         .animate-fade-up { animation: fadeUp 0.5s ease-out both; }
//         .animate-live { animation: livePulse 1.8s ease-in-out infinite; }
//         @media (prefers-reduced-motion: reduce) { .animate-fade-up, .animate-live { animation: none !important; } }
//       `}</style>

//       <section className="flex min-h-0 min-w-0 flex-col gap-6">
//         <div className="grid grid-cols-2 gap-3 animate-fade-up lg:grid-cols-4" style={{ animationDelay: "60ms" }}>
//           {statistics.map((statistic) => <StatCard key={statistic.label} {...statistic} />)}
//         </div>
//       </section>

//       <aside className="flex min-h-0 min-w-0 flex-col gap-6">
//         <div className="flex flex-wrap items-center justify-end gap-4 animate-fade-up">
//           <div className="flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 px-3 py-1.5 text-sm font-medium text-amber-400">
//             <Radio size={14} className="animate-live" /> LIVE
//           </div>
//           <div className="text-right">
//             <div className="font-mono-data text-lg font-semibold text-stone-100">{timeLabel}</div>
//             <div className="text-xs text-stone-500">{dateLabel}</div>
//           </div>
//         </div>
//         <div className="flex flex-1 flex-col gap-3 rounded-xl border p-4 animate-fade-up" style={{ background: "var(--bg-hover)", borderColor: "var(--border)", animationDelay: "120ms" }}>
//           {categories.map((category) => (
//             <button
//               key={category.label}
//               type="button"
//               onClick={() => setCrimeType((current) => current === category.label ? "All" : category.label)}
//               className={`flex flex-1 items-center gap-3 rounded-xl border bg-[#282b2f] px-4 py-3 text-left text-sm font-medium transition-all duration-300 ${crimeType === category.label ? "border-amber-500/40 bg-[#3e4652] text-amber-300 shadow-[0_8px_20px_-12px_rgba(251,191,36,0.55)]" : "border-white/5 text-stone-300 shadow-[0_8px_20px_-14px_rgba(0,0,0,0.65)] hover:border-white/10 hover:bg-[#3e4652] hover:text-stone-100 hover:shadow-[0_10px_24px_-12px_rgba(0,0,0,0.75)]"}`}
//             >
//               <span className={`h-3 w-3 shrink-0 rounded-full ring-4 ring-black/10 ${category.color}`} />
//               {category.label}
//             </button>
//           ))}
//         </div>
//       </aside>
//     </div>
//   );
// }
