import { ArrowRight, Calendar, FileText } from "lucide-react";
import { Link } from "react-router-dom";

import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";

function CaseCard({ caseData }) {
  return (
    <Link
      to={`/cases/${caseData.id}`}
      className="group block rounded-2xl border border-gray-700 bg-[#1A202C] p-6 transition hover:-translate-y-1 hover:border-amber-500"
    >
      {/* Status + Priority */}
      <div className="mb-5 flex items-center justify-between">
        <StatusBadge status={caseData.status} />
        <PriorityBadge priority={caseData.priority} />
      </div>

      {/* Case Title */}
      <h2 className="text-xl font-bold text-white">
        {caseData.title}
      </h2>

      {/* Crime Category */}
      <p className="mt-2 text-sm text-amber-400 font-medium">
        {caseData.category}
      </p>

      {/* Case ID */}
      <div className="mt-5 flex items-center gap-2 text-gray-400">
        <FileText size={16} />
        <span>{caseData.caseId}</span>
      </div>

      {/* Registration Date */}
      <div className="mt-2 flex items-center gap-2 text-gray-500">
        <Calendar size={16} />
        <span>
          Registered {caseData.registrationDate}
        </span>
      </div>

      {/* Arrow */}
      <div className="mt-6 flex justify-end">
        <ArrowRight
          size={20}
          className="text-gray-500 transition group-hover:text-amber-400"
        />
      </div>
    </Link>
  );
}

export default CaseCard;