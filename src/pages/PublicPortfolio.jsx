import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { AlertCircle, Loader2, Sparkles } from "lucide-react";
import { BRAND } from "../config/brand";
import { getPortfolioByUsername } from "../firebase/firestore";
import PortfolioPreview from "../templates/PortfolioPreview";
function PublicPortfolio() {
  const { username } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);
  useEffect(() => {
    const load = async () => {
      if (!username) return;
      setLoading(true);
      try {
        const doc = await getPortfolioByUsername(username);
        if (!doc) {
          setError("Portfolio not found");
        } else {
          setData(doc);
        }
      } catch (e) {
        setError(e.message || "Error loading portfolio");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [username]);
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-slate-300">
          <Loader2 className="animate-spin" size={32} />
          <p>Loading portfolio...</p>
        </div>
      </div>
    );
  }
  if (error || !data) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4">
        <div className="max-w-md text-center rounded-2xl border border-white/10 bg-slate-900/60 p-8">
          <div className="h-14 w-14 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
            <AlertCircle size={28} className="text-red-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Portfolio not found</h1>
          <p className="text-slate-400 mb-6">
            The portfolio <span className="text-cyan-300 font-mono">/{username}</span> doesn't exist
            or is no longer available.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg shadow-cyan-500/25"
          >
            <Sparkles size={16} />
            Build your own on {BRAND.name}
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-white">
      <PortfolioPreview data={data} templateId={data.templateId} />
    </div>
  );
}
export { PublicPortfolio as default };
