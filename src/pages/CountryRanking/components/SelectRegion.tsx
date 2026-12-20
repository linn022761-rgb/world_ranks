
import type { SelectRegions } from "./FilterSidebar";

interface SelectRegionProps {
  regions: SelectRegions;
  value: string[];
  setSelectedRegions: (value: string[]) => void;
}

function SelectRegion({
  regions,
  value,
  setSelectedRegions,
}: SelectRegionProps) {
  const handleRegionClick = (region: string) => {
    if (value.includes(region)) {
      setSelectedRegions(value.filter((item) => item !== region));
    } else {
      setSelectedRegions([...value, region]);
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-slate-300">
        Region
      </h3>

      <div className="grid grid-cols-2 gap-2">
        {regions.map((region) => {
          const isSelected = value.includes(region.label);

          return (
            <button
              key={region.label}
              type="button"
              onClick={() => handleRegionClick(region.label)}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200
                ${
                  isSelected
                    ? "border-emerald-500 bg-emerald-500/15 text-emerald-400"
                    : "border-slate-700 bg-slate-800/60 text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400"
                }`}
            >
              {region.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SelectRegion;
