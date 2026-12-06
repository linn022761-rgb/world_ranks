import {Routes,Route,Outlet} from 'react-router-dom'
import {lazy,Suspense} from 'react'

const CountryRanking = lazy(()=> import("./pages/CountryRanking"))
const CountryDetail = lazy(()=> import("./pages/CountryDetail"))

function Layout(){
  return(
    <>
      <Suspense fallback={<p className="p-10 text-center">Loading...</p>}>
        <Outlet/>
      </Suspense>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<Layout/>}>
        <Route path="/" element={<CountryRanking/>}/>
        <Route path="/country/:uuid" element={<CountryDetail/>}/>
      </Route>
    </Routes>
  )
}

export default App