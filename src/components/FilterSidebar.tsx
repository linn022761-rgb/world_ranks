import SelectRegion from "./SelectRegion";
import SelectInput from "./SelectInput"
import SelectCheckbox from "./SelectCheckbox";

export type SelectOption = Array<{label:string,value:string}>
export type SelectRegions = Array<{label:string}>


interface SelectInputProps{
  select:string;
  setSelect:(value:string)=>void;
  selectedRegions:string[];
  setSelectedRegions:(value:string[])=>void;
  isMember:boolean;
  setIsMember:(value:boolean)=>void;
  isIndependent:boolean;
  setIsIndependent:(value:boolean)=>void;
}

function FilterSidebar({select,setSelect,selectedRegions,setSelectedRegions,isMember,setIsMember,isIndependent,setIsIndependent}:SelectInputProps) {
  const options:SelectOption =[
    {label:"Population",value:'population'},
    {label:"Name",value:'name'},
    {label:"Area(km²)",value:'area'}
  ]

  const regions:SelectRegions=[
    {label:"Americas"},
    {label:"Antarctic"},
    {label:"Africa"},
    {label:"Asia"},
    {label:"Europe"},
    {label:"Oceania"}
  ]

  
  
  return (
    <div className="md:w-1/4 sm:w-full bg-green-900">
      <SelectInput label="Sort by :" name="country" options={options} value={select} setSelect={setSelect} />
      <SelectRegion regions={regions} value={selectedRegions} setSelectedRegions={setSelectedRegions}/>
      <SelectCheckbox  isMember={isMember} setIsMember={setIsMember} isIndependent={isIndependent} setIsIndependent={setIsIndependent} />
    </div>
  )
}

export default FilterSidebar