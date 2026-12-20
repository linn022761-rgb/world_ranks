import type { CountryProps } from "../types/CountryProps";
function CountryHero({country}: CountryProps) {
  return (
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
  );
}

export default CountryHero;
