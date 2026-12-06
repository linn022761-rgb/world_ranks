import { useNavigate } from "react-router-dom";
import type { Country } from "../types/country";

interface CountryTablePorps {
  countries: Country[];
}

function CountryTable({ countries }: CountryTablePorps) {
  const navigate = useNavigate();
  return (
    <div className="w-full bg-fuchsia-900 md:flex-1">
      <table>
        <thead>
          <tr>
            <th>Flag</th>
            <th>Name</th>
            <th>Population</th>
            <th>
              Area&#40;km<sup>2</sup>&#41;
            </th>
            <th>Region</th>
          </tr>
        </thead>
        <tbody>
          {countries.length === 0 ? (
            <tr>
              <td colSpan={5}>No countries found.</td>
            </tr>
          ) : (
            countries.map((country) => (
              <tr key={country.uuid} onClick={()=>navigate(`/country/${country.uuid}`)}>
                <td>
                  <img
                    src={country.flag.url_png || undefined}
                    alt={country.names.common}
                    width="50"
                    height="50"
                  />
                </td>
                
                  <td>{country.names.common}</td>
                

                <td>{country.population.toLocaleString('en-US')}</td>
                <td>{country.area?.kilometers.toLocaleString('en-US')}</td>
                <td>{country.region}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CountryTable;
