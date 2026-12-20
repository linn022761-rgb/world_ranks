import { Routes, Route, Outlet } from "react-router-dom";
import { lazy, Suspense } from "react";

const HomePage = lazy(() => import("./pages/HomePage"));
const CountryRanking = lazy(() => import("./pages/CountryRanking"));
const CountryDetail = lazy(() => import("./pages/CountryDetail"));

function Layout() {
  return (
    <>
      <Suspense fallback={<p className="p-10 text-center">Loading...</p>}>
        <Outlet />
      </Suspense>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/countries" element={<CountryRanking />} />
        <Route path="/country/:code" element={<CountryDetail />} />
      </Route>
    </Routes>
  );
}

export default App;
