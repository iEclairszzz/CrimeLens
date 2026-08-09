// import AnalyticsHeatmap from "../components/analytics/AnalyticsHeatmap";
// import {
//   MonthlyTrend,
//   CategoryDistribution,
//   AreaComparison,
// } from "../components/analytics/AnalyticsChart";

// function Analytics() {
//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold text-white">
//           Analytics
//         </h1>

//         <p className="mt-1 text-sm text-slate-400">
//           Crime statistics, trends, hotspots, and performance insights
//         </p>
//       </div>

//       {/* Heatmap */}
//       <AnalyticsHeatmap />

//       {/* Charts */}
//       <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
//         {/* Monthly Trend */}
//         <div className="rounded-[20px] border border-[#263041] bg-[#161B22] p-7 shadow-xl shadow-black/20">
//           <div className="mb-5">
//             <h2 className="text-lg font-semibold text-white">
//               Monthly Crime Trend
//             </h2>

//             <p className="text-sm text-slate-400">
//               Reported cases over the last 12 months
//             </p>
//           </div>

//           <div className="h-[320px]">
//             <MonthlyTrend />
//           </div>
//         </div>

//         {/* Category Distribution */}
//         <div className="rounded-[20px] border border-[#263041] bg-[#161B22] p-7 shadow-xl shadow-black/20">
//           <div className="mb-5">
//             <h2 className="text-lg font-semibold text-white">
//               Crime Distribution
//             </h2>

//             <p className="text-sm text-slate-400">
//               Cases grouped by crime category
//             </p>
//           </div>

//           <CategoryDistribution />
//         </div>

//         {/* Area Comparison */}
//         <div className="rounded-[20px] border border-[#263041] bg-[#161B22] p-7 shadow-xl shadow-black/20 xl:col-span-2">
//           <div className="mb-5">
//             <h2 className="text-lg font-semibold text-white">
//               Area Comparison
//             </h2>

//             <p className="text-sm text-slate-400">
//               Reported cases across major cities
//             </p>
//           </div>

//           <div className="h-[340px]">
//             <AreaComparison />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Analytics;
import {
  MonthlyTrend,
  CategoryDistribution,
  AreaComparison,
} from "../components/analytics/AnalyticsChart";

function Analytics() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Analytics
        </h1>

        <p className="mt-1 text-sm text-slate-400">
          Crime statistics, trends, hotspots, and performance insights
        </p>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Monthly Trend */}
        <div className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-card)] p-7 shadow-xl shadow-black/20">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-white">
              Monthly Crime Trend
            </h2>

            <p className="text-sm text-slate-400">
              Reported cases over the last 12 months
            </p>
          </div>

          <div className="h-[320px]">
            <MonthlyTrend />
          </div>
        </div>

        {/* Category Distribution */}
        <div className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-card)] p-7 shadow-xl shadow-black/20">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-white">
              Crime Distribution
            </h2>

            <p className="text-sm text-slate-400">
              Cases grouped by crime category
            </p>
          </div>

          <CategoryDistribution />
        </div>

        {/* Area Comparison */}
        <div className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-card)] p-7 shadow-xl shadow-black/20 xl:col-span-2">
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-white">
              Area Comparison
            </h2>

            <p className="text-sm text-slate-400">
              Reported cases across major cities
            </p>
          </div>

          <div className="h-[340px]">
            <AreaComparison />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
