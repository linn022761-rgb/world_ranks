
import { Search, X } from "lucide-react";

interface SearchBarProps {
  type: string;
  placeholder: string;
  value: string;
  setSearch: (value: string) => void;
}

function SearchBar({
  type,
  placeholder,
  value,
  setSearch,
}: SearchBarProps) {
  return (
    <div className="relative w-full">
      <Search
        size={19}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
      />

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(event) => setSearch(event.target.value)}
        className="w-full rounded-xl border border-slate-700 bg-slate-950 py-3 pl-11 pr-11 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 hover:border-slate-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
      />

      {value && (
        <button
          type="button"
          onClick={() => setSearch("")}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-emerald-400"
          aria-label="Clear search"
        >
          <X size={17} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
