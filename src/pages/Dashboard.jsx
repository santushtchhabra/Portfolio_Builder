import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  User,
  FileText,
  Palette,
  ExternalLink,
  Share2,
  Copy,
  Check,
  LogOut,
  Pencil,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { usePortfolio } from "../context/PortfolioContext";
import { getUserPortfolio } from "../firebase/firestore";
function Dashboard() {
  const { user, logout } = useAuth();
  const { setPortfolio } = usePortfolio();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [savedPortfolio, setSavedPortfolio] = useState(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const load = async () => {
      if (!user) return;
      try {
        const doc = await getUserPortfolio(user.uid);
        setSavedPortfolio(doc);
        if (doc) setPortfolio(doc);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user]);
  const handleLogout = async () => {
    await logout();
    navigate("/");
  };
  const portfolioUrl = savedPortfolio?.username
    ? `${window.location.origin}/p/${savedPortfolio.username}`
    : null;
  const copyLink = () => {
    if (portfolioUrl) {
      navigator.clipboard.writeText(portfolioUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2e3);
    }
  };
  const cards = [
    {
      title: savedPortfolio ? "Edit Portfolio" : "Build Portfolio",
      desc: savedPortfolio
        ? "Update your portfolio content, template and links."
        : "Start building your portfolio from scratch or use sample data.",
      icon: User,
      to: "/builder",
      color: "from-cyan-500 to-blue-600",
      action: savedPortfolio ? "Edit" : "Start",
    },
    {
      title: "Resume Builder",
      desc: "Create an ATS-friendly resume, download as PDF, or import from your portfolio.",
      icon: FileText,
      to: "/resume",
      color: "from-emerald-500 to-teal-600",
      action: "Open",
    },
    {
      title: "Change Template",
      desc: "Switch between Minimal, Professional, Creative A and Creative B with live preview.",
      icon: Palette,
      to: "/templates",
      color: "from-fuchsia-500 to-pink-600",
      action: "Browse",
    },
  ];
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-900/40 p-8"
        >
          <div className="flex items-center gap-4">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                referrerPolicy="no-referrer"
                alt=""
                className="h-16 w-16 rounded-full border-2 border-cyan-400/50"
              />
            ) : (
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                {user?.displayName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase()}
              </div>
            )}
            <div className="flex-1">
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Welcome back{user?.displayName ? `, ${user.displayName.split(" ")[0]}` : ""} 👋
              </h1>
              <p className="text-slate-400 mt-0.5">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg border border-white/10 text-slate-300 hover:bg-white/5 hover:text-white transition-colors"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>

          {portfolioUrl && (
            <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-10 w-10 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-300 flex-shrink-0">
                  <Share2 size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Your portfolio is live at</p>
                  <a
                    href={portfolioUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cyan-300 hover:text-cyan-200 font-medium text-sm truncate block"
                  >
                    {portfolioUrl}
                  </a>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={copyLink}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/20 text-cyan-200 text-sm font-medium hover:bg-cyan-500/30 transition-colors flex items-center gap-1.5"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? "Copied!" : "Copy link"}
                </button>
                <a
                  href={portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-medium flex items-center gap-1.5"
                >
                  <ExternalLink size={14} /> Visit
                </a>
              </div>
            </div>
          )}
        </motion.div>

        <div className="mb-6">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            <LayoutDashboard size={18} className="text-cyan-400" /> Quick actions
          </h2>
        </div>

        {loading ? (
          <div className="text-slate-400 py-10 text-center">Loading your dashboard...</div>
        ) : (
          <div className="grid md:grid-cols-3 gap-5">
            {cards.map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group rounded-2xl border border-white/10 bg-slate-900/60 p-6 hover:border-white/20 hover:-translate-y-1 transition-all"
              >
                <div
                  className={`h-11 w-11 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center shadow-lg mb-4`}
                >
                  <c.icon size={20} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{c.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{c.desc}</p>
                <Link
                  to={c.to}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-cyan-300 transition-colors"
                >
                  {c.action} <Pencil size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        {savedPortfolio && (
          <div className="mt-10">
            <h2 className="text-lg font-semibold text-white mb-4">Your current portfolio</h2>
            <div className="rounded-2xl border border-white/10 bg-white overflow-hidden h-[500px] relative">
              <div className="absolute inset-0 origin-top-left scale-[0.5] w-[200%] h-[200%] pointer-events-none">
                <iframe
                  src={`/p/${savedPortfolio.username}?embed=1`}
                  title="Portfolio preview"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <Link
                  to={`/p/${savedPortfolio.username}`}
                  target="_blank"
                  className="pointer-events-auto px-4 py-2 rounded-lg bg-white text-slate-900 text-sm font-medium shadow-lg hover:scale-105 transition-transform inline-flex items-center gap-1.5"
                >
                  Open full page <ExternalLink size={14} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
export { Dashboard as default };
