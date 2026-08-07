import { Clock3 } from "lucide-react";

function RecentActivity({ activities }) {
  return (
    <div className="rounded-2xl border border-gray-700 bg-[#1A202C] p-6 shadow-sm">
      <h2 className="mb-6 text-xl font-bold text-white">
        Recent Activity
      </h2>

      <div className="space-y-5">
        {activities.map((activity, index) => (
          <div
            key={index}
            className="flex gap-4 border-l-2 border-amber-500 pl-4"
          >
            <Clock3
              size={18}
              className="mt-1 text-amber-400"
            />

            <div>
              <p className="font-semibold text-white">
                {activity.action}
              </p>

              <p className="text-sm text-gray-400">
                {activity.time}
              </p>

              <p className="mt-1 text-gray-300">
                {activity.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecentActivity;