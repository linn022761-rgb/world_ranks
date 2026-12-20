import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import {
  getCountryByCode,
  getNeighborCountries,
} from "../../services/countryApi";
import BackButton from "./components/BackButton";
import CountryHero from "./components/CountryHero";
import CountryInformation from "./components/CountryInformation";
import NeighboringCountries from "./components/NeighboringCountries";
import LoadingState from "./components/LoadingState";
import ErrorState from "./components/ErrorState";

function CountryDetail() {
  const { code } = useParams<{ code: string }>();

  const {
    data: country,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["country", code],
    queryFn: () => getCountryByCode(code!),
    enabled: !!code,
  });

  // Get neighboring countries
  const {
    data: neighboringCountries = [],
    isLoading: isNeighborLoading,
    isError: isNeighborError,
  } = useQuery({
    queryKey: ["neighbors", code],
    queryFn: () => getNeighborCountries(code!),
    enabled: !!country?.codes.alpha_3,
  });

  if (isLoading) {
    return <LoadingState />;
  }

  if (isError || !country) {
    return <ErrorState />;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Back Button */}
        <BackButton />

        {/* Country Hero */}
        <CountryHero country={country} />

        {/* Country Information */}
        <CountryInformation country={country} />

        {/* Neighboring Countries */}
        <NeighboringCountries
          neighboringCountries={neighboringCountries}
          isNeighborLoading={isNeighborLoading}
          isNeighborError={isNeighborError}
          countryName={country.names.common}
        />
      </div>
    </div>
  );
}

export default CountryDetail;
