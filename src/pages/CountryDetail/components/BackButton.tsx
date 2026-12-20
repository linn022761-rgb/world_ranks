import { Link } from "react-router-dom";
function BackButton() {
  return (
    <Link
      to="/countries"
      className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-emerald-400"
    >
      <span>←</span>
      Back to Countries
    </Link>
  );
}

export default BackButton;
