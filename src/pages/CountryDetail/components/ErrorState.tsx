import { Link } from "react-router-dom"
function ErrorState() {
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
  )
}

export default ErrorState