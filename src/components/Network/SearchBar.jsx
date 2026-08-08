// src/components/Network/SearchBar.jsx

import { Search, X } from "lucide-react";

export default function SearchBar({
  search,
  setSearch,
  results = [],
  onSelect,
}) {
  const hasSearch = search.trim().length > 0;

  return (
    <div className="relative z-50">
      {/* Search input */}

      <div className="flex h-11 items-center rounded-xl border border-zinc-700 bg-zinc-950 px-3 shadow-sm transition focus-within:border-blue-500">
        <Search
          size={17}
          className="shrink-0 text-zinc-500"
        />

        <input
          type="text"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search people, evidence, timeline..."
          className="ml-3 min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
        />

        {hasSearch && (
          <button
            type="button"
            onClick={() => setSearch("")}
            className="rounded-md p-1 text-zinc-500 transition hover:bg-zinc-800 hover:text-white"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {/* Search results */}

      {hasSearch && (
        <div className="absolute left-0 right-0 top-12 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-2xl">
          {results.length > 0 ? (
            <div className="max-h-72 overflow-y-auto p-1">
              {results.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelect(node)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition hover:bg-zinc-800"
                >
                  <div
                    className={`
                      flex
                      h-8
                      w-8
                      shrink-0
                      items-center
                      justify-center
                      rounded-lg
                      ${getCategoryBackground(
                        node.data.category
                      )}
                    `}
                  >
                    <span className="text-xs font-semibold text-white">
                      {getCategoryInitial(
                        node.data.category
                      )}
                    </span>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-white">
                      {node.data.title}
                    </p>

                    <p className="truncate text-xs text-zinc-500">
                      {node.data.subtitle ||
                        node.data.category}
                    </p>
                  </div>

                  <span className="shrink-0 text-[10px] uppercase tracking-wide text-zinc-600">
                    {node.data.category}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="px-4 py-5 text-center">
              <p className="text-sm text-zinc-400">
                No matching entities
              </p>

              <p className="mt-1 text-xs text-zinc-600">
                Try a name, case ID, evidence title, or
                event type.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function getCategoryInitial(category) {
  switch (category) {
    case "case":
      return "C";

    case "suspect":
      return "S";

    case "evidence":
      return "E";

    case "timeline":
      return "T";

    case "officer":
      return "O";

    case "witness":
      return "W";

    default:
      return "?";
  }
}

function getCategoryBackground(category) {
  switch (category) {
    case "case":
      return "bg-blue-600";

    case "suspect":
      return "bg-red-600";

    case "evidence":
      return "bg-amber-500";

    case "timeline":
      return "bg-violet-600";

    case "officer":
      return "bg-emerald-600";

    case "witness":
      return "bg-green-600";

    default:
      return "bg-zinc-700";
  }
}