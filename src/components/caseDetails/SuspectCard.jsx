import { Clock3 } from "lucide-react";

function SuspectCard({ suspect }) {
  const riskColors = {
    High: "bg-red-500/20 text-red-400",
    Medium: "bg-yellow-500/20 text-yellow-400",
    Low: "bg-green-500/20 text-green-400",
  };

  const statusColors = {
    Wanted: "bg-red-600/20 text-red-400",
    "Under Surveillance": "bg-blue-500/20 text-blue-400",
    Questioned: "bg-purple-500/20 text-purple-400",
    Arrested: "bg-green-500/20 text-green-400",
  };

  return (
    <div className="rounded-2xl border border-gray-700 bg-[#1A202C] p-5 transition hover:border-amber-500">

      <div className="flex items-start justify-between">

        <div>

          <h3 className="text-lg font-bold text-white">
            {suspect.name}
          </h3>

          <p className="mt-1 text-gray-400">
            {suspect.role}
          </p>

        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${riskColors[suspect.risk]}`}
        >
          {suspect.risk} Risk
        </span>

      </div>

      <div className="mt-5 flex flex-wrap gap-3">

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${statusColors[suspect.status]}`}
        >
          {suspect.status}
        </span>

        <span className="rounded-full bg-gray-700 px-3 py-1 text-xs text-gray-300">
          Evidence Linked: {suspect.evidenceLinked}
        </span>

      </div>

      <div className="mt-5">

        <p className="text-sm text-gray-400">
          Aliases
        </p>

        <p className="mt-1 text-gray-300">
          {suspect.aliases.length
            ? suspect.aliases.join(", ")
            : "None"}
        </p>

        <div className="mt-5 flex items-center gap-2 text-sm text-gray-500">
            <Clock3 size={16} />
            <span>Last Updated: {suspect.lastUpdated}</span>
        </div>

      </div>

    </div>
  );
}

export default SuspectCard;