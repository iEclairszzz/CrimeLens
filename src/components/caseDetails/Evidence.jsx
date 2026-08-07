import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import EvidenceCard from "./EvidenceCard";
import EvidenceFilters from "./EvidenceFilters";

function Evidence({ evidence }) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredEvidence = useMemo(() => {
    return evidence.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.evidenceId.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        activeFilter === "All" || item.type === activeFilter;

      return matchesSearch && matchesType;
    });
  }, [evidence, search, activeFilter]);

  return (
    <div className="space-y-6">

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
        />

        <input
          type="text"
          placeholder="Search evidence..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-gray-700 bg-[#1A202C] py-3 pl-11 pr-4 text-white outline-none focus:border-amber-500"
        />
      </div>

      {/* Filters */}
      <EvidenceFilters
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
      />

      {/* Grid */}
      {filteredEvidence.length ? (
        <div className="grid gap-6 lg:grid-cols-2">
          {filteredEvidence.map((item) => (
            <EvidenceCard
              key={item.id}
              evidence={item}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-700 p-12 text-center text-gray-500">
          No evidence matches your search.
        </div>
      )}

    </div>
  );
}

export default Evidence;