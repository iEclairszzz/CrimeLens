import StatusBadge from "../cases/StatusBadge";
import PriorityBadge from "../cases/PriorityBadge";

function CaseHeader({ caseData }) {
  return (
    <div className="rounded-2xl bg-[#1A202C] border border-gray-700 p-6">

      <h1 className="text-3xl font-bold text-white">
        {caseData.title}
      </h1>

      <div className="mt-3 flex flex-wrap gap-8 text-gray-400">

        <div>
          <span className="font-semibold text-gray-300">
            Case ID:
          </span>{" "}
          {caseData.caseId}
        </div>

        <div>
          <span className="font-semibold text-gray-300">
            Registered:
          </span>{" "}
          {caseData.registrationDate} • {caseData.registrationTime}
        </div>

      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">

        <StatusBadge status={caseData.status} />

        <PriorityBadge priority={caseData.priority} />

        <span className="rounded-full bg-blue-500/20 px-3 py-1 text-sm font-semibold text-blue-400">
          {caseData.category}
        </span>

      </div>

    </div>
  );
}

export default CaseHeader;