
interface SelectCheckboxProps {
  isMember: boolean;
  setIsMember: (value: boolean) => void;
  isIndependent: boolean;
  setIsIndependent: (value: boolean) => void;
}

function SelectCheckbox({
  isMember,
  setIsMember,
  isIndependent,
  setIsIndependent,
}: SelectCheckboxProps) {
  return (
    <div className="space-y-3">
      <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-800 bg-slate-950 p-3 text-sm text-slate-300 transition hover:border-emerald-500/40">
        <input
          type="checkbox"
          checked={isMember}
          onChange={(e) => setIsMember(e.target.checked)}
          className="h-4 w-4 cursor-pointer accent-emerald-500"
        />

        <span>Member of the United Nations</span>
      </label>

      <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-800 bg-slate-950 p-3 text-sm text-slate-300 transition hover:border-emerald-500/40">
        <input
          type="checkbox"
          checked={isIndependent}
          onChange={(e) => setIsIndependent(e.target.checked)}
          className="h-4 w-4 cursor-pointer accent-emerald-500"
        />

        <span>Independent</span>
      </label>
    </div>
  );
}

export default SelectCheckbox;
