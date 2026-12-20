
import type { SelectOption } from "./FilterSidebar";

interface SelectInputProps {
  label: string;
  name: string;
  options: SelectOption;
  value: string;
  setSelect: (value: string) => void;
}

function SelectInput({
  label,
  name,
  options,
  value,
  setSelect,
}: SelectInputProps) {
  return (
    <div className="space-y-2">
      <label
        htmlFor={name}
        className="block text-sm font-medium text-slate-300"
      >
        {label}
      </label>

      <select
        id={name}
        name={name}
        value={value}
        onChange={(e) => setSelect(e.target.value)}
        className="w-full cursor-pointer appearance-none rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-sm text-slate-200 outline-none transition hover:border-slate-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            className="bg-slate-900 text-slate-100"
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SelectInput;
