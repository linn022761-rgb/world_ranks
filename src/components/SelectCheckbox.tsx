
interface SelectCheckboxProps {
  isMember: boolean;
  setIsMember: (value: boolean) => void;
  isIndependent:boolean;
  setIsIndependent:(value:boolean)=>void;
}

function SelectCheckbox({
  isMember,
  setIsMember,
  isIndependent,
  setIsIndependent
}: SelectCheckboxProps) {
  return (
    <div>
      <label>Status</label>
      <label>
        <input
          type="checkbox"
          checked={isMember}
          onChange={(e) => setIsMember(e.target.checked)}
        />
        Member of the United Nations
      </label>
      <label>
        <input
          type="checkbox"
          checked={isIndependent}
          onChange={(e) => setIsIndependent(e.target.checked)}
        />
        Independent
      </label>
    </div>
  );
}

export default SelectCheckbox;
