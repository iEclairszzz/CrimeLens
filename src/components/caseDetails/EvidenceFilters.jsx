function EvidenceFilters({ activeFilter, setActiveFilter }) {
  const filters = [
    "All",
    "Document",
    "Image",
    "Video",
    "Audio",
    "Digital",
  ];

  return (
    <div className="mb-6 flex flex-wrap gap-3">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => setActiveFilter(filter)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            activeFilter === filter
              ? "bg-amber-500 text-black"
              : "bg-[#1A202C] text-gray-300 hover:bg-[#2A3344]"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default EvidenceFilters;