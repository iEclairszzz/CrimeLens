import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const monthlyData = [
  { month: "Sep", cases: 420 },
  { month: "Oct", cases: 468 },
  { month: "Nov", cases: 449 },
  { month: "Dec", cases: 512 },
  { month: "Jan", cases: 574 },
  { month: "Feb", cases: 602 },
  { month: "Mar", cases: 641 },
  { month: "Apr", cases: 618 },
  { month: "May", cases: 688 },
  { month: "Jun", cases: 721 },
  { month: "Jul", cases: 756 },
  { month: "Aug", cases: 803 },
];

const categoryData = [
  { name: "Robbery", value: 40, color: "#F4B942" },
  { name: "Theft", value: 25, color: "#D89E27" },
  { name: "Kidnapping", value: 15, color: "#A78BFA" },
  { name: "Murder", value: 10, color: "#EF4444" },
  { name: "Others", value: 10, color: "#64748B" },
];

const areaData = [
  { area: "Mumbai", cases: 1084 },
  { area: "Delhi", cases: 932 },
  { area: "Bengaluru", cases: 811 },
  { area: "Pune", cases: 698 },
  { area: "Kolkata", cases: 645 },
  { area: "Hyderabad", cases: 602 },
];

const tooltipStyle = {
  background: "#0B0F19",
  border: "1px solid #2B3442",
  borderRadius: 12,
  color: "#F8FAFC",
};

export function MonthlyTrend() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={monthlyData} margin={{ left: -18, right: 8, top: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#263041" />

        <XAxis
          dataKey="month"
          tick={{ fill: "#94A3B8", fontSize: 12 }}
          axisLine={{ stroke: "#263041" }}
          tickLine={false}
        />

        <YAxis
          tick={{ fill: "#94A3B8", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip contentStyle={tooltipStyle} />

        <Line
          type="monotone"
          dataKey="cases"
          stroke="#F4B942"
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 6, fill: "#F4B942" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function CategoryDistribution() {
  return (
    <div className="flex flex-col gap-5">
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={100}
              paddingAngle={3}
            >
              {categoryData.map((item) => (
                <Cell key={item.name} fill={item.color} />
              ))}
            </Pie>

            <Tooltip contentStyle={tooltipStyle} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {categoryData.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between text-sm"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: item.color }}
              />

              <span className="text-slate-300">{item.name}</span>
            </div>

            <span className="font-medium text-white">
              {item.value}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AreaComparison() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={areaData}
        margin={{ left: -18, right: 8, top: 8, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#263041" />

        <XAxis
          dataKey="area"
          tick={{ fill: "#94A3B8", fontSize: 12 }}
          axisLine={{ stroke: "#263041" }}
          tickLine={false}
        />

        <YAxis
          tick={{ fill: "#94A3B8", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip
          contentStyle={tooltipStyle}
          cursor={{ fill: "#1F2937" }}
        />

        <Bar
          dataKey="cases"
          fill="#F4B942"
          radius={[7, 7, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function MiniLine({ data }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="value"
          stroke="#F4B942"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
