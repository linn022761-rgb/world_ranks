
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import {
  getCountryByCode,
  getNeighborCountries,
} from "../../services/countryApi";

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
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-emerald-400">
        <p className="animate-pulse text-lg font-medium">
          Loading country...
        </p>
      </div>
    );
  }

  if (isError || !country) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 text-white">
        <h1 className="text-2xl font-bold">Country not found</h1>
        <Link
          to="/"
          className="rounded-lg bg-emerald-500 px-5 py-2 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">

        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-emerald-400"
        >
          <span>←</span>
          Back to Countries
        </Link>

        {/* Country Hero */}
        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

          <div className="flex flex-col items-center gap-6 p-6 sm:flex-row sm:p-10">

            {/* Flag */}
            <div className="flex h-40 w-full max-w-60 items-center justify-center overflow-hidden rounded-xl border border-slate-700 bg-slate-800 p-3 sm:h-36 sm:w-60">
              <img
                src={country.flag.url_png}
                alt={`${country.names.common} flag`}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            {/* Country Name */}
            <div className="flex-1 text-center sm:text-left">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                Country Details
              </p>

              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {country.names.common}
              </h1>

              <p className="mt-2 text-sm text-slate-400 sm:text-base">
                {country.names.official}
              </p>

              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:justify-start">
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  {country.region}
                </span>

                <span className="rounded-full border border-slate-700 bg-slate-800 px-3 py-1 text-xs text-slate-300">
                  {country.subregion || "N/A"}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Country Information */}
        <section className="mt-8">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white">
              Country Information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Important facts and statistics
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            {/* Population */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-emerald-500/40">
              <p className="text-sm text-slate-400">Population</p>
              <h3 className="mt-3 text-2xl font-bold text-white">
                {country.population.toLocaleString("en-US")}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                Total population
              </p>
            </div>

            {/* Area */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-emerald-500/40">
              <p className="text-sm text-slate-400">Area</p>
              <h3 className="mt-3 text-2xl font-bold text-white">
                {country.area?.kilometers?.toLocaleString("en-US") ?? "N/A"}
              </h3>
              <p className="mt-1 text-xs text-slate-500">Square kilometers (km²)</p>
            </div>

            {/* Capital */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-emerald-500/40">
              <p className="text-sm text-slate-400">Capital</p>
              <h3 className="mt-3 text-2xl font-bold text-white">
                {country.capitals?.map((capital) => capital.name).join(", ") || "N/A"}
              </h3>
              <p className="mt-1 text-xs text-slate-500">Capital city</p>
            </div>

            {/* Region */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 transition hover:border-emerald-500/40">
              <p className="text-sm text-slate-400">Region</p>
              <h3 className="mt-3 text-2xl font-bold text-white">
                {country.region || "N/A"}
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {country.subregion || "N/A"}
              </p>
            </div>

          </div>
        </section>

        {/* Neighboring Countries */}
        <section className="mt-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-white">
              Neighboring Countries
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Explore countries that share borders with {country.names.common}
            </p>
          </div>

          {isNeighborLoading && (
            <p className="animate-pulse text-sm text-emerald-400">
              Loading neighboring countries...
            </p>
          )}

          {isNeighborError && (
            <p className="text-sm text-red-400">
              Failed to load neighboring countries.
            </p>
          )}

          {!isNeighborLoading &&
            !isNeighborError &&
            neighboringCountries.length === 0 && (
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
                <p className="text-slate-400">
                  No neighboring countries available.
                </p>
              </div>
            )}

          {!isNeighborLoading && !isNeighborError && neighboringCountries.length > 0 && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {neighboringCountries.map((neiCountry) => (
                <Link
                  key={neiCountry.codes.alpha_3}
                  to={`/country/${neiCountry.codes.alpha_3}`}
                  className="group flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900 p-4 transition duration-200 hover:-translate-y-1 hover:border-emerald-500/50 hover:bg-slate-800"
                >
                  <div className="flex h-12 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-800 p-1">
                    <img
                      src={neiCountry.flag.url_png}
                      alt={neiCountry.names.common}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate font-semibold text-slate-200 transition group-hover:text-emerald-400">
                      {neiCountry.names.common}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {neiCountry.codes.alpha_3}
                    </p>
                  </div>

                  <span className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-emerald-400">
                    →
                  </span>
                </Link>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  );
}

export default CountryDetail;
