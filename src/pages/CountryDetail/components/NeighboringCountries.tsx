import { Link } from "react-router-dom";
import type { Country } from "../../../types/country";

interface NeighboringCountriesProps{
  neighboringCountries:Country[];
  isNeighborLoading:boolean;
  isNeighborError: boolean;
  countryName: string;
}
function NeighboringCountries({
  neighboringCountries,
  isNeighborLoading,
  isNeighborError,
  countryName,
}:NeighboringCountriesProps) {
  return (
    <section className="mt-10">
      <div className="mb-5">
        <h2 className="text-xl font-bold text-white">Neighboring Countries</h2>
        <p className="mt-1 text-sm text-slate-500">
          Explore countries that share borders with {countryName}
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

      {!isNeighborLoading &&
        !isNeighborError &&
        neighboringCountries.length > 0 && (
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
  );
}

export default NeighboringCountries;
