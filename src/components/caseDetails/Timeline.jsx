import { useMemo, useState } from "react";

import TimelineFilters from "./TimelineFilters";
import TimelineItem from "./TimelineItem";

function Timeline({ timeline }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredTimeline = useMemo(() => {
    if (activeFilter === "All") return timeline;

    return timeline.filter(
      (event) => event.type === activeFilter
    );
  }, [timeline, activeFilter]);

  return (
    <div className="rounded-2xl border border-gray-700 bg-[#1A202C] p-6">
      <h2 className="mb-6 text-2xl font-bold text-white">
        Investigation Timeline
      </h2>

      <TimelineFilters
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />

      <div className="mt-8">
        {filteredTimeline.map((event) => (
          <TimelineItem
            key={event.id}
            event={event}
          />
        ))}
      </div>
    </div>
  );
}

export default Timeline;