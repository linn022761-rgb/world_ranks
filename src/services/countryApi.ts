import { api } from "./api";
import type { Country } from "../types/country";

interface CountryFilters{
  search:string;
  regions:string[];
  isMember:boolean;
  isIndependent:boolean;
}

const fetchCountries = async(
  filters:CountryFilters,
  region?:string
):Promise<Country[]>=>{
  const allCountries:Country[] = [];
  let offset = 0;
  let hasMore = true;

  while (hasMore){
    const params: Record<string,string |number|boolean>={
      limit:100,
      offset,
    }

    if(filters.search.trim()){
      params.q = filters.search.trim();
    }

    if(region){
      params.region = region;
    }

    if(filters.isMember){
      params["memberships.un"] = true;
    }

    if(filters.isIndependent){
      params["classification.sovereign"] = true;
    }

    const response = await api.get("/countries/v5",{
      params,
    })

    const result = response.data.data;

    allCountries.push(...result.objects);

    hasMore = result.meta.more;
    offset+= 100;

    
  }
  return allCountries;
}


export const getCountries = async(
  filters:CountryFilters
):Promise<Country[]>=>{
  const regions = filters.regions;

  if(regions.length === 0){
    return fetchCountries(filters);
  }

  const results = await Promise.all(
    regions.map((region) => fetchCountries(filters,region))
  )

  const uniqueCountries = new Map(
    results.flat().map((country)=>[country.codes.alpha_3,country])
  )

  return Array.from(uniqueCountries.values());
}

// Get one country's detail
export const getCountryByCode = async(
  code:string
):Promise<Country | null>=>{
  const response = await api.get(
    `/countries/v5/codes.alpha_3/${code}`
  )
  return response.data.data.objects[0] ?? null;
}

// Get neighboring countries

export const getNeighborCountries = async(
  code:string
):Promise<Country[]>=>{
  const response = await api.get(
    `/countries/v5/borders/${code}`
  )
  return response.data.data.objects;
}

