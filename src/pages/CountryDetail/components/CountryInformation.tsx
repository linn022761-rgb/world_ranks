import type { CountryProps } from "../types/CountryProps";
function CountryInformation({country}: CountryProps) {
  return (
    <section className="mt-8">
      <div className="mb-4">
        <h2 className="text-xl font-bold text-white">Country Information</h2>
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
          <p className="mt-1 text-xs text-slate-500">Total population</p>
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
            {country.capitals?.map((capital) => capital.name).join(", ") ||
              "N/A"}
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
  );
}

export default CountryInformation;
