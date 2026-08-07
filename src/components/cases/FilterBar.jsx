function FilterBar({
  status,
  setStatus,
  priorities,
  setPriorities,
//   category,
//   setCategory,
  sortBy,
  setSortBy,
}) {
  const priorityOptions = [
    "Critical",
    "High",
    "Medium",
    "Low",
  ];

  function togglePriority(priority) {
    if (priorities.includes(priority)) {
      setPriorities(priorities.filter((p) => p !== priority));
    } else {
      setPriorities([...priorities, priority]);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4">

      {/* Status */}

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg bg-[#1A202C] border border-gray-700 px-3 py-2 text-white"
      >
        <option>All</option>
        <option>Open</option>
        <option>Pending</option>
        <option>Closed</option>
      </select>

      {/* Priority */}

      <details className="relative">
        <summary className="cursor-pointer rounded-lg border border-gray-700 bg-[#1A202C] px-4 py-2 text-white list-none">
          Priority
        </summary>

        <div className="absolute mt-2 w-44 rounded-xl border border-gray-700 bg-[#202735] p-3 z-50">

          {priorityOptions.map((priority) => (

            <label
              key={priority}
              className="flex items-center gap-2 py-1 text-gray-200"
            >
              <input
                type="checkbox"
                checked={priorities.includes(priority)}
                onChange={() => togglePriority(priority)}
              />

              {priority}
            </label>

          ))}

        </div>

      </details>

      {/* Category */}

        <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-lg bg-[#1A202C] border border-gray-700 px-3 py-2 text-white"
        >
        <option>All</option>
        <option>New</option>
        <option>Active</option>
        <option>Pending</option>
        <option>Closed</option>
        </select>

      {/* Sort */}

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="rounded-lg bg-[#1A202C] border border-gray-700 px-3 py-2 text-white"
      >
        <option value="updated">
          Last Updated
        </option>

        <option value="priority">
          Priority (High → Low)
        </option>

        <option value="created">
          Creation Date
        </option>

      </select>

    </div>
  );
}

export default FilterBar;