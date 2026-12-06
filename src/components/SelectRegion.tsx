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
  return (
    <div>
      {regions.map((region) => (
        <label key={region.label}>
          <input
            type="checkbox"
            checked={value.includes(region.label)}
            onChange={(e) => {
              if (e.target.checked) {
                setSelectedRegions([...value, region.label]);
              } else {
                setSelectedRegions(
                  value.filter((i) =>i !== region.label),
                );
              }
            }}
          />
          {region.label}
        </label>
      ))}
    </div>
  );
}

export default SelectRegion;
