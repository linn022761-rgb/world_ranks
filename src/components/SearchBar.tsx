interface SearchBarProps{
    type:string,
    placeholder:string,
    value:string,
    setSearch:(value:string)=>void;
}

function SearchBar({type,placeholder,value,setSearch}:SearchBarProps) {
  return (
    <div><input type={type} placeholder={placeholder} value={value} onChange={(event)=>setSearch(event.target.value)} className="px-3  w-full sm:w-2xs text-sm" /></div>
  )
}

export default SearchBar