import { api } from "./api";
import type { Country } from "../types/country";


export interface CountryFilters{
  search:string;
  regions:string[];
  isMember:boolean;
  isIndependent:boolean;
}

interface GetCountriesParams{
  filters: CountryFilters;
  page:number;
}

interface CountriesResponse{
  countries:Country[];
  total:number;
}

export const getCountries = async({
  filters,
  page,
  
}:GetCountriesParams): Promise<CountriesResponse>=>{
  const limit = 10;
  const offset = (page-1)* limit;

  const params:Record<string,string | number | boolean> = {
    limit:limit,
    offset,
  }

  if(filters.search.trim()){
    params.q = filters.search.trim();
  }

  if(filters.regions.length === 1){
    params.region = filters.regions[0];
  }

  if(filters.isMember){
    params["memberships.un"] = true;
  }

  if(filters.isIndependent){
    params["classification.sovereign"] = true;
  }

  const response = await api.get("/countries/v5",{params,})

  const result = response.data.data;

  return{
    countries: result.objects,
    total:result.meta.total,
  }

}

// Get one country's detail
export const getCountryByCode = async(
  code:string
): Promise<Country | null> =>{
  const response = await api.get(
    `/countries/v5/codes.alpha_3/${code}`
  )

  return response.data.data.objects[0] ?? null;
}


// Get neighboring countries
export const getNeighborCountries = async(
  code:string
): Promise<Country[]>=>{
  const response = await api.get(
    `/countries/v5/borders/${code}`
  )

  return response.data.data.objects;
}

