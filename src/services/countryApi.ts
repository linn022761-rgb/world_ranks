// import { api } from "./api";
// import type { Country } from "../types/country";


// export const getAllCountries = async()=>{
//     const allCountries:Country[] = [];
//     let offset = 0;
//     let hasmore = true;

//     while(hasmore){
//         const response = await api.get('/countries/v5',{
//         params:{
//             limit:100,
//             offset:offset,
//         },
//     })
//     const data:Country[] = response.data.data.objects;
//     allCountries.push(...data);
//     hasmore = response.data.data.meta.more;

//     offset+=100;
//     }
    
    
//     return allCountries;
    
// }

import { sampleCountries } from "../data/countries";

export const getAllCountries = async () => {
  return sampleCountries;
};

