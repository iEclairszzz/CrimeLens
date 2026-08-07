function AssignedPersonnelCard({ personnel }) {
  return (
    <div className="rounded-2xl border border-gray-700 bg-[#1A202C] p-6">

      <h2 className="mb-6 text-xl font-bold text-white">
        Assigned Personnel
      </h2>

      <div className="grid md:grid-cols-3 gap-8">

        <div>

          <p className="text-sm text-gray-400">
            Lead Detective
          </p>

          <p className="mt-2 text-white font-semibold">
            {personnel.leadDetective}
          </p>

        </div>

        <div>

          <p className="text-sm text-gray-400">
            Department
          </p>

          <p className="mt-2 text-white font-semibold">
            {personnel.department}
          </p>

        </div>

        <div>

          <p className="text-sm text-gray-400">
            Collaborating Units
          </p>

          <p className="mt-2 text-white font-semibold">
            {personnel.collaboratingUnits.join(" • ")}
          </p>

        </div>

      </div>

    </div>
  );
}

export default AssignedPersonnelCard;