import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import SuspectCard from "./SuspectCard";

function Suspects({ suspects }) {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return suspects.filter((suspect) =>
      suspect.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [suspects, search]);

  return (
    <div className="space-y-6">

      <div className="relative">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
        />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search suspects..."
          className="w-full rounded-xl border border-gray-700 bg-[#1A202C] py-3 pl-11 pr-4 text-white outline-none focus:border-amber-500"
        />

      </div>

      <div className="grid gap-5 lg:grid-cols-2">

        {filtered.map((suspect) => (
          <SuspectCard
            key={suspect.id}
            suspect={suspect}
          />
        ))}

      </div>

      {!filtered.length && (
        <div className="rounded-xl border border-dashed border-gray-700 p-10 text-center text-gray-500">
          No suspects found.
        </div>
      )}

    </div>
  );
}

export default Suspects;