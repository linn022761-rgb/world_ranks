import type { SelectOption } from "./FilterSidebar";

interface SelectInputProps{
    label:string;
    name:string;
    options:SelectOption
    value:string;
    setSelect:(value:string)=>void
}

function SelectInput({label,name,options,value,setSelect}:SelectInputProps) {
  return (
    <div>
        <label>{label}</label>
        <select name={name} value={value} onChange={(e)=>setSelect(e.target.value)}>
            {options.map((option)=>(
                <option key={option.value} value={option.value}>{option.label}</option>
            ))}
            
        </select>
    </div>
  )
}

export default SelectInput