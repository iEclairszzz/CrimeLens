import {
  Users,
  FolderOpen,
  MapPin,
  FileText,
  Eye,
} from "lucide-react";

function StatisticsCard({ stats }) {
  const items = [
    {
      icon: <Users size={18} />,
      label: "Suspects",
      value: stats.suspects,
    },
    {
      icon: <FolderOpen size={18} />,
      label: "Evidence",
      value: stats.evidence,
    },
    {
      icon: <Eye size={18} />,
      label: "Witnesses",
      value: stats.witnesses,
    },
    {
      icon: <MapPin size={18} />,
      label: "Locations",
      value: stats.locations,
    },
    {
      icon: <FileText size={18} />,
      label: "Documents",
      value: stats.documents,
    },
  ];

  return (
    <div className="rounded-2xl border border-gray-700 bg-[#1A202C] p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-white">
        Investigation Statistics
      </h2>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-xl bg-[#222A38] px-4 py-3"
          >
            <div className="flex items-center gap-3 text-gray-300">
              {item.icon}
              <span>{item.label}</span>
            </div>

            <span className="text-lg font-bold text-amber-400">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatisticsCard;