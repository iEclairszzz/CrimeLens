import {
  FileText,
  Image,
  Video,
  Mic,
  HardDrive,
  ArrowRight,
  User,
  Clock3,
} from "lucide-react";

function EvidenceCard({ evidence }) {
  const iconMap = {
    Document: FileText,
    Image: Image,
    Video: Video,
    Audio: Mic,
    Digital: HardDrive,
  };

  const Icon = iconMap[evidence.type] || FileText;

  const statusColors = {
    Collected: "bg-green-500/20 text-green-400",
    "Under Analysis": "bg-yellow-500/20 text-yellow-400",
    Submitted: "bg-blue-500/20 text-blue-400",
    Archived: "bg-gray-600/30 text-gray-300",
  };

  return (
    <div className="group rounded-2xl border border-gray-700 bg-[#1A202C] p-6 transition hover:-translate-y-1 hover:border-amber-500">

      {/* Header */}
      <div className="flex items-start justify-between">

        <div className="flex items-start gap-3">

          <div className="rounded-xl bg-[#222A38] p-3 text-amber-400">
            <Icon size={22} />
          </div>

          <div>

            <h3 className="text-lg font-bold text-white">
              {evidence.title}
            </h3>

            <div className="mt-1 flex items-center gap-2 text-sm text-gray-400">
              <Icon size={15} />
              <span>
                {evidence.type} • {evidence.category}
              </span>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              {evidence.evidenceId}
            </p>

          </div>

        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            statusColors[evidence.status]
          }`}
        >
          {evidence.status}
        </span>

      </div>

      {/* Divider */}
      <div className="my-6 border-t border-gray-700" />

      {/* Details */}
      <div className="space-y-4">

        <div className="flex items-center gap-3 text-gray-300">
          <User size={18} className="text-gray-500" />

          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Uploaded By
            </p>

            <p>{evidence.uploadedBy}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-gray-300">
          <Clock3 size={18} className="text-gray-500" />

          <div>
            <p className="text-xs uppercase tracking-wide text-gray-500">
              Added
            </p>

            <p>{evidence.dateAdded}</p>
          </div>
        </div>

      </div>

      {/* Footer */}
      <div className="mt-6 flex items-center justify-end border-t border-gray-700 pt-4">

        <button className="flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-amber-400">
          Evidence Details
          <ArrowRight
            size={17}
            className="transition group-hover:translate-x-1"
          />
        </button>

      </div>

    </div>
  );
}

export default EvidenceCard;