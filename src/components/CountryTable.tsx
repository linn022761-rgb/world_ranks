
import { useNavigate } from "react-router-dom";
import type { Country } from "../types/country";

interface CountryTableProps {
  countries: Country[];
}

function CountryTable({ countries }: CountryTableProps) {
  const navigate = useNavigate();

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-800">
      <table className="w-full min-w-[700px] border-collapse text-left">
        <thead className="bg-slate-800/80">
          <tr className="text-xs uppercase tracking-wider text-slate-400">
            <th className="px-5 py-4 font-semibold">Flag</th>
            <th className="px-5 py-4 font-semibold">Country</th>
            <th className="px-5 py-4 text-right font-semibold">
              Population
            </th>
            <th className="px-5 py-4 text-right font-semibold">
              Area (km²)
            </th>
            <th className="px-5 py-4 font-semibold">Region</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-800">
          {countries.map((country, index) => (
            <tr
              key={country.codes.alpha_3}
              onClick={() =>
                navigate(`/country/${country.codes.alpha_3}`)
              }
              className="cursor-pointer transition-colors duration-200 hover:bg-emerald-500/10"
            >
              <td className="px-5 py-4">
                <img
                  src={country.flag.url_png || undefined}
                  alt={`${country.names.common} flag`}
                  className="h-7 w-10 rounded object-cover shadow-sm"
                  loading="lazy"
                />
              </td>

              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-slate-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium text-slate-100 transition-colors group-hover:text-emerald-400">
                    {country.names.common}
                  </span>
                </div>
              </td>

              <td className="px-5 py-4 text-right text-sm tabular-nums text-slate-300">
                {country.population.toLocaleString("en-US")}
              </td>

              <td className="px-5 py-4 text-right text-sm tabular-nums text-slate-300">
                {country.area?.kilometers?.toLocaleString("en-US") ?? "—"}
              </td>

              <td className="px-5 py-4">
                <span className="inline-flex rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                  {country.region}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CountryTable;

