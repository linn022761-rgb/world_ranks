import { useQuery } from "@tanstack/react-query";
import { getAllCountries } from "../../services/countryApi";
import Header from "../../components/Header";
import SearchBar from "../../components/SearchBar";
import FilterSidebar from "../../components/FilterSidebar";
import CountryTable from "../../components/CountryTable";
import { useState, useMemo } from "react";
function CountryRanking() {
  const {
    data: countries,
    isLoading,
    isSuccess,
  } = useQuery({
    queryKey: ["countries"],
    queryFn: getAllCountries,
  });

  const [search, setSearch] = useState("");
  const [select, setSelect] = useState("population");
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [isMember, setIsMember] = useState(false);
  const [isIndependent,setIsIndependent] = useState(false);

  const searchValue = search.trim().toLowerCase();
  const filteredCountries = useMemo(() => {
    const res =
      countries?.filter((country) => {
        const matchesSearch =
          country?.names.common.toLowerCase().includes(searchValue) ||
          country?.region.toLowerCase().includes(searchValue) ||
          country?.subregion.toLowerCase().includes(searchValue);

          
        const matchesRegion = selectedRegions.length === 0 || selectedRegions.includes(country.region)
        const matchesMember = !isMember || country.memberships.un;
        const matchesIndependent = !isIndependent || country.independent;
      
        return matchesSearch && matchesRegion && matchesMember && matchesIndependent;
      }) ?? [];

    const selectedValue = [...res];
    if (select === "population") {
      selectedValue.sort((a, b) => b.population - a.population);
    } else if (select === "name") {
      selectedValue.sort((a, b) =>
        a.names.common.localeCompare(b.names.common),
      );
    } else {
      selectedValue.sort(
        (a, b) => (b.area?.kilometers ?? 0) - (a.area?.kilometers ?? 0),
      );
    }
    return selectedValue;
  }, [search, countries, select, selectedRegions,isMember,isIndependent]);
  // bg-[url(/img/globe.png)]
  return (
    <div className="bg-slate-900 min-h-screen text-white mx-auto px-4 py-6 max-w-7xl gap-6 flex flex-col">
      <Header />
      <div className="bg-cyan-900 p-6 rounded-2xl h-auto ">
        <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto bg-blue-900 items-center justify-between">
          <p>
            Found {filteredCountries?.length} of {countries?.length} countries
          </p>
          <SearchBar
            type="search"
            placeholder="Search by Name, Region, Subregion"
            value={search}
            setSearch={setSearch}
          />
        </div>
        <div className="flex flex-col sm:flex-row">
          <FilterSidebar
            select={select}
            setSelect={setSelect}
            selectedRegions={selectedRegions}
            setSelectedRegions={setSelectedRegions}
            isMember={isMember}
            setIsMember={setIsMember}
            isIndependent = {isIndependent}
            setIsIndependent = {setIsIndependent}
          />

          {isLoading && <div>Loading...</div>}
          {isSuccess && countries?.length > 0 && (
            <CountryTable countries={filteredCountries} />
          )}
        </div>
      </div>
    </div>
  );
}

export default CountryRanking;
