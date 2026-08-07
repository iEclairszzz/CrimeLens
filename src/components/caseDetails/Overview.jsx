import SummaryCard from "./overview/SummaryCard";
import StatisticsCard from "./overview/StatisticsCard";
import RecentActivity from "./overview/RecentActivity";
import NotesCard from "./overview/NotesCard";

function Overview({ caseData }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <SummaryCard summary={caseData.summary} />

        <StatisticsCard stats={caseData.statistics} />
      </div>

      <RecentActivity
        activities={caseData.recentActivity}
      />

      <NotesCard notes={caseData.notes} />
    </div>
  );
}

export default Overview;