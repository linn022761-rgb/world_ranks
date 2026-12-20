
import SelectRegion from "./SelectRegion";
import SelectInput from "./SelectInput";
import SelectCheckbox from "./SelectCheckbox";

export type SelectOption = Array<{
  label: string;
  value: string;
}>;

export type SelectRegions = Array<{
  label: string;
}>;

interface SelectInputProps {
  sortBy: string;
  setSortBy: (value: string) => void;
  selectedRegions: string[];
  setSelectedRegions: (value: string[]) => void;
  isMember: boolean;
  setIsMember: (value: boolean) => void;
  isIndependent: boolean;
  setIsIndependent: (value: boolean) => void;
}

function FilterSidebar({
  sortBy,
  setSortBy,
  selectedRegions,
  setSelectedRegions,
  isMember,
  setIsMember,
  isIndependent,
  setIsIndependent,
}: SelectInputProps) {
  const options: SelectOption = [
    { label: "Population", value: "population" },
    { label: "Name", value: "name" },
    { label: "Area (km²)", value: "area" },
  ];

  const regions: SelectRegions = [
    { label: "Americas" },
    { label: "Antarctic" },
    { label: "Africa" },
    { label: "Asia" },
    { label: "Europe" },
    { label: "Oceania" },
  ];

  return (
    <div className="w-full space-y-6">
      {/* Filter heading */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">
          Filters
        </h3>

        <span className="rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-400">
          Refine results
        </span>
      </div>

      {/* Sort section */}
      <section className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Sort countries
        </h4>

        <SelectInput
          label="Sort by"
          name="country"
          options={options}
          value={sortBy}
          setSelect={setSortBy}
        />
      </section>

      <div className="h-px bg-slate-800" />

      {/* Region section */}
      <section className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Region
        </h4>

        <SelectRegion
          regions={regions}
          value={selectedRegions}
          setSelectedRegions={setSelectedRegions}
        />
      </section>

      <div className="h-px bg-slate-800" />

      {/* Other filters */}
      <section className="space-y-3">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Country status
        </h4>

        <SelectCheckbox
          isMember={isMember}
          setIsMember={setIsMember}
          isIndependent={isIndependent}
          setIsIndependent={setIsIndependent}
        />
      </section>
    </div>
  );
}

export default FilterSidebar;
