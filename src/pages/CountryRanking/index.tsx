
import { useQuery } from "@tanstack/react-query";
import { getCountries } from "../../services/countryApi";
import Header from "../../components/Header";
import SearchBar from "../../components/SearchBar";
import FilterSidebar from "../../components/FilterSidebar";
import CountryTable from "../../components/CountryTable";
import { useState, useMemo, useEffect } from "react";

function CountryRanking() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [select, setSelect] = useState("population");
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [isMember, setIsMember] = useState(false);
  const [isIndependent, setIsIndependent] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 800);

    return () => clearTimeout(timer);
  }, [search]);

  const {
    data: countries = [],
    isLoading,
    isError,
    isFetching,
  } = useQuery({
    queryKey: [
      "countries",
      debouncedSearch,
      selectedRegions,
      isMember,
      isIndependent,
    ],
    queryFn: () =>
      getCountries({
        search: debouncedSearch,
        regions: selectedRegions,
        isMember,
        isIndependent,
      }),
  });

  // Sort countries
  const sortedCountries = useMemo(() => {
    const result = [...countries];

    if (select === "population") {
      result.sort((a, b) => b.population - a.population);
    } else if (select === "name") {
      result.sort((a, b) =>
        a.names.common.localeCompare(b.names.common)
      );
    } else {
      result.sort(
        (a, b) =>
          (b.area?.kilometers ?? 0) -
          (a.area?.kilometers ?? 0)
      );
    }

    return result;
  }, [countries, select]);

  // Reset to page 1 when search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, selectedRegions, isMember, isIndependent]);

  // Pagination calculations
  const totalPages = Math.ceil(sortedCountries.length / pageSize);

  const paginatedCountries = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;

    return sortedCountries.slice(
      startIndex,
      startIndex + pageSize
    );
  }, [sortedCountries, currentPage, pageSize]);

  const startItem =
    sortedCountries.length === 0
      ? 0
      : (currentPage - 1) * pageSize + 1;

  const endItem = Math.min(
    currentPage * pageSize,
    sortedCountries.length
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <Header />

        <main className="mt-8 space-y-6">
          {/* Page heading */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                World Data Explorer
              </p>
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Country Rankings
            </h1>

            <p className="max-w-2xl text-sm text-slate-400">
              Explore countries around the world and compare
              population, area and regional information.
            </p>
          </div>

          {/* Ranking content */}
          <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-xl shadow-black/20">
            {/* Search and result count */}
            <div className="flex flex-col gap-4 border-b border-slate-800 p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  Explore Countries
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Found{" "}
                  <span className="font-semibold text-emerald-400">
                    {sortedCountries.length}
                  </span>{" "}
                  countries
                </p>
              </div>

              <div className="w-full lg:max-w-md">
                <SearchBar
                  type="search"
                  placeholder="Search by name, region, subregion..."
                  value={search}
                  setSearch={setSearch}
                />
              </div>
            </div>

            {/* Filters and table */}
            <div className="flex flex-col lg:flex-row">
              <aside className="w-full border-b border-slate-800 p-4 lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r lg:p-5">
                <FilterSidebar
                  select={select}
                  setSelect={setSelect}
                  selectedRegions={selectedRegions}
                  setSelectedRegions={setSelectedRegions}
                  isMember={isMember}
                  setIsMember={setIsMember}
                  isIndependent={isIndependent}
                  setIsIndependent={setIsIndependent}
                />
              </aside>

              <div className="min-w-0 flex-1 p-4 sm:p-6">
                {isLoading && (
                  <div className="py-16 text-center text-slate-400">
                    Loading countries...
                  </div>
                )}

                {isError && (
                  <div className="py-16 text-center text-red-400">
                    Failed to load countries.
                  </div>
                )}

                {!isLoading && !isError && (
                  <>
                    {isFetching && (
                      <p className="mb-3 text-xs text-emerald-400">
                        Updating countries...
                      </p>
                    )}

                    {sortedCountries.length > 0 ? (
                      <>
                        <CountryTable countries={paginatedCountries} />

                        {/* Pagination controls */}
                        <div className="mt-5 flex flex-col gap-4 border-t border-slate-800 pt-5 sm:flex-row sm:items-center sm:justify-between">
                          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-400">
                            <span>
                              Showing{" "}
                              <span className="font-medium text-slate-200">
                                {startItem}-{endItem}
                              </span>{" "}
                              of{" "}
                              <span className="font-medium text-slate-200">
                                {sortedCountries.length}
                              </span>
                            </span>

                            <span className="text-slate-600">·</span>

                            <label
                              htmlFor="page-size"
                              className="text-xs"
                            >
                              Rows:
                            </label>

                            <select
                              id="page-size"
                              value={pageSize}
                              onChange={(e) => {
                                setPageSize(Number(e.target.value));
                                setCurrentPage(1);
                              }}
                              className="rounded-lg border border-slate-700 bg-slate-800 px-2 py-1 text-sm text-slate-200 outline-none focus:border-emerald-500"
                            >
                              <option value={10}>10</option>
                              <option value={20}>20</option>
                              <option value={50}>50</option>
                            </select>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() =>
                                setCurrentPage((prev) =>
                                  Math.max(prev - 1, 1)
                                )
                              }
                              disabled={currentPage === 1}
                              className="rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:border-emerald-500 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-30"
                              aria-label="Previous page"
                            >
                              &larr;
                            </button>

                            <span className="min-w-24 text-center text-sm text-slate-400">
                              Page{" "}
                              <span className="font-semibold text-emerald-400">
                                {currentPage}
                              </span>{" "}
                              of {totalPages}
                            </span>

                            <button
                              onClick={() =>
                                setCurrentPage((prev) =>
                                  Math.min(prev + 1, totalPages)
                                )
                              }
                              disabled={currentPage >= totalPages}
                              className="rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:border-emerald-500 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-30"
                              aria-label="Next page"
                            >
                              &rarr;
                            </button>
                          </div>
                        </div>
                      </>
                    ) : (
                      <div className="py-16 text-center">
                        <p className="text-lg font-semibold text-slate-200">
                          No countries found
                        </p>
                        <p className="mt-2 text-sm text-slate-400">
                          Try changing your search or filters.
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default CountryRanking;
