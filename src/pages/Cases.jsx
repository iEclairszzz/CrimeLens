import { useMemo, useState } from "react";

import SearchBar from "../components/cases/SearchBar";
import FilterBar from "../components/cases/FilterBar";
import CaseCard from "../components/cases/CaseCard";

import { cases } from "../data/cases";

function Cases() {
  const [search, setSearch] = useState("");

  const [status, setStatus] = useState("All");

  const [priorities, setPriorities] = useState([]);

  const [category, setCategory] = useState("All");

  const [sortBy, setSortBy] = useState("updated");

  const priorityOrder = {
    Critical: 4,
    High: 3,
    Medium: 2,
    Low: 1,
  };

  const filteredCases = useMemo(() => {
    let filtered = [...cases];

    if (search) {
      filtered = filtered.filter((c) =>
        c.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (status !== "All") {
      filtered = filtered.filter((c) => c.status === status);
    }

    if (category !== "All") {
      filtered = filtered.filter((c) => c.category === category);
    }

    if (priorities.length > 0) {
      filtered = filtered.filter((c) =>
        priorities.includes(c.priority)
      );
    }

    if (sortBy === "updated") {
      filtered.sort(
        (a, b) => new Date(b.updated) - new Date(a.updated)
      );
    }

    if (sortBy === "created") {
      filtered.sort(
        (a, b) => new Date(b.created) - new Date(a.created)
      );
    }

    if (sortBy === "priority") {
      filtered.sort(
        (a, b) =>
          priorityOrder[b.priority] -
          priorityOrder[a.priority]
      );
    }

    return filtered;
  }, [search, status, priorities, category, sortBy]);

  return (
    <div className="p-8">

      <div className="flex justify-between items-center mb-8">

        <div>

          <h1 className="text-4xl font-bold text-white">
            Cases
          </h1>

          <p className="text-gray-400 mt-2">
            Manage and monitor investigations.
          </p>

        </div>

        <button className="rounded-xl bg-amber-500 px-5 py-3 font-semibold text-black hover:bg-amber-400">
          + New Case
        </button>

      </div>

      <div className="flex flex-wrap justify-between gap-5 mb-8">

        <SearchBar
          value={search}
          onChange={setSearch}
        />

        <FilterBar
          status={status}
          setStatus={setStatus}
          priorities={priorities}
          setPriorities={setPriorities}
          category={category}
          setCategory={setCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        {filteredCases.map((item) => (

          <CaseCard
            key={item.id}
            caseData={item}
          />

        ))}

      </div>

    </div>
  );
}

export default Cases;