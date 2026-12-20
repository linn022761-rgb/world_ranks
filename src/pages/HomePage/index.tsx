import { Link } from "react-router-dom";
import Header from "../CountryRanking/components/Header";

function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Header />

        {/* Hero Section */}
        <main>
          <section className="relative mt-8 overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 px-6 py-16 sm:px-12 sm:py-24">
            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />

            <div className="relative max-w-3xl">
              <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Explore the world
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Discover the World,
                <span className="block text-emerald-400">
                  One Country at a Time.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                Explore countries around the globe. Compare population, land
                area and regions, discover country information, and find
                neighboring countries with WorldRanks.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/countries"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  Explore Countries
                  <span>→</span>
                </Link>

                <a
                  href="#features"
                  className="inline-flex items-center justify-center rounded-xl border border-slate-700 px-6 py-3 font-semibold text-slate-300 transition hover:border-emerald-500/50 hover:text-emerald-400"
                >
                  Learn More
                </a>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section id="features" className="py-16 sm:py-20">
            <div className="mb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
                What you can explore
              </p>

              <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                Explore World Data
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">
                Everything you need to discover and compare countries in one
                place.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {/* Feature 1 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-emerald-500/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-2xl">
                  🌍
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  Country Explorer
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Browse countries from different regions and discover useful
                  information about each country.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-emerald-500/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-2xl">
                  📊
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  Country Rankings
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Compare countries by population, name and geographical area
                  using sorting and filtering tools.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-1 hover:border-emerald-500/40">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-2xl">
                  🧭
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  Neighboring Countries
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-400">
                  Discover countries that share borders and navigate between
                  their detail pages.
                </p>
              </div>
            </div>
          </section>

          {/* Call to Action */}
          <section className="mb-16 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-6 py-10 text-center sm:px-10">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Ready to Explore?
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
              Start discovering countries, comparing world data, and learning
              more about our planet.
            </p>

            <Link
              to="/countries"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
            >
              Explore Now
              <span>→</span>
            </Link>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800 py-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <p className="font-bold text-white">
              World<span className="text-emerald-400">Ranks</span>
            </p>

            <p className="text-xs text-slate-500">
              Explore the world, one country at a time.
            </p>

            <p className="text-xs text-slate-600">
              © {new Date().getFullYear()} WorldRanks
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default HomePage;
