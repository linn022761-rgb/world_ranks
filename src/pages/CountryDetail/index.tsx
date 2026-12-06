import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { getAllCountries } from "../../services/countryApi";

function CountryDetail() {
  const {
    data: countries,
    isLoading,
    isSuccess,
  } = useQuery({
    queryKey: ["countries"],
    queryFn: getAllCountries,
  });
  const { uuid } = useParams<{ uuid: string }>();
  const country = countries?.find((item) => item.uuid === uuid);
  const neighboringCountries = countries?.filter((item) =>
    country?.borders?.includes(item.codes.alpha_3),
  );
  return (
    <div>
      {isLoading && <div>Loading...</div>}
      {isSuccess && !country && <div>Country not found.</div>}

      {isSuccess && country && (
        <div>
          <p>
            <img src={country.flag.url_png} alt={country.names.common} />
          </p>
          <p>{country?.names.common}</p>
          <p>{country?.names.official}</p>
          <p>{country?.population.toLocaleString("en-US")}</p>
          <p>{country?.area?.kilometers.toLocaleString("en-US")}</p>
          <ul>
            {country.capitals?.map((capital) => (
              <li key={capital.name}>{capital.name}</li>
            ))}
          </ul>
          <p>{country.region}</p>
          <p>{country.subregion}</p>
          <ul>
            {neighboringCountries?.map((neiCountry) => (
              <li key={neiCountry.uuid}><Link to={`/country/${neiCountry.uuid}`}>Neighboring Country: {neiCountry.names.common}</Link></li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default CountryDetail;
