import { Search } from "lucide-react";

function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full max-w-md">

      <Search
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        type="text"
        placeholder="Search cases..."
        className="w-full rounded-xl border border-gray-700 bg-[#1A202C] py-3 pl-11 pr-4 text-white outline-none focus:border-amber-500"
      />

    </div>
  );
}

export default SearchBar;   