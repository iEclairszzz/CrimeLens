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
import { useTheme } from "../../utils/theme";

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
  background: "var(--tooltip-bg)",
  border: "1px solid var(--tooltip-border)",
  borderRadius: 12,
  color: "var(--text-primary)",
};

export function MonthlyTrend() {
  const [theme] = useTheme();
  return (
    <ResponsiveContainer key={theme} width="100%" height="100%">
      <LineChart data={monthlyData} margin={{ left: -18, right: 8, top: 8 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />

        <XAxis
          dataKey="month"
          tick={{ fill: "var(--text-muted)", fontSize: 12 }}
          axisLine={{ stroke: "var(--chart-grid)" }}
          tickLine={false}
        />

        <YAxis
          tick={{ fill: "var(--text-muted)", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip contentStyle={tooltipStyle} />

        <Line
          type="monotone"
          dataKey="cases"
          stroke="var(--accent)"
          strokeWidth={3}
          dot={false}
          activeDot={{ r: 6, fill: "var(--accent)" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function CategoryDistribution() {
  const [theme] = useTheme();
  return (
    <div className="flex flex-col gap-5">
      <div className="h-[260px]">
        <ResponsiveContainer key={theme} width="100%" height="100%">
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
  const [theme] = useTheme();
  return (
    <ResponsiveContainer key={theme} width="100%" height="100%">
      <BarChart
        data={areaData}
        margin={{ left: -18, right: 8, top: 8, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />

        <XAxis
          dataKey="area"
          tick={{ fill: "var(--text-muted)", fontSize: 12 }}
          axisLine={{ stroke: "var(--chart-grid)" }}
          tickLine={false}
        />

        <YAxis
          tick={{ fill: "var(--text-muted)", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip
          contentStyle={tooltipStyle}
          cursor={{ fill: "var(--chart-cursor)" }}
        />

        <Bar
          dataKey="cases"
          fill="var(--accent)"
          radius={[7, 7, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function MiniLine({ data }) {
  const [theme] = useTheme();
  return (
    <ResponsiveContainer key={theme} width="100%" height="100%">
      <LineChart data={data}>
        <Line
          type="monotone"
          dataKey="value"
          stroke="var(--accent)"
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
