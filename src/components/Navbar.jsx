import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Home, User, LogOut, LayoutDashboard, FileText, Palette } from "lucide-react";
import Hamburger from "./Hamburger";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
    navigate("/");
  };
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive ? "bg-cyan-500/10 text-cyan-300" : "text-slate-300 hover:text-white hover:bg-white/5"}`;
  const mobileLinks = [
    { to: "/", label: "Home", icon: <Home size={18} /> },
    { to: "/templates", label: "Templates", icon: <Palette size={18} /> },
  ];
  const authLinks = user
    ? [
        { to: "/dashboard", label: "Dashboard", icon: <LayoutDashboard size={18} /> },
        { to: "/builder", label: "Edit Portfolio", icon: <User size={18} /> },
        { to: "/resume", label: "Resume Builder", icon: <FileText size={18} /> },
      ]
    : [];
  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-slate-950/80 backdrop-blur-xl border-b border-white/5" : "bg-transparent"}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo size="md" />

          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/" className={linkClass}>
              Home
            </NavLink>
            <NavLink to="/templates" className={linkClass}>
              Templates
            </NavLink>
            {user && (
              <>
                <NavLink to="/dashboard" className={linkClass}>
                  Dashboard
                </NavLink>
                <NavLink to="/builder" className={linkClass}>
                  Edit Portfolio
                </NavLink>
                <NavLink to="/resume" className={linkClass}>
                  Resume
                </NavLink>
              </>
            )}
          </div>

          <div className="hidden md:flex items-center gap-2">
            {user ? (
              <div className="hidden md:flex items-center gap-2">
  {user ? (
  <div className="flex items-center gap-3">
    <div className="flex items-center gap-2.5 pl-1 pr-4 py-1 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/40 transition-colors">
      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-cyan-500/30">
        {(user.displayName || user.email)?.[0]?.toUpperCase()}
      </div>
      <div className="leading-tight">
        <p className="text-[11px] ml-6.5 text-blue-300">Welcome</p>
        <p className="text-sm font-semibold bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">
          {user.displayName || user.email?.split("@")[0]}
        </p>
      </div>
    </div>

    <button
      onClick={handleLogout}
      className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
    >
      <LogOut size={16} />
      Logout
    </button>
  </div>
) : (
  <>
    {/* Login aur Get Started wale Link waise hi rehne do */}
  </>
)}
</div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>

          <Hamburger isOpen={isOpen} toggle={() => setIsOpen((prev) => !prev)} />
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-slate-950/95 backdrop-blur-xl border-t border-white/5"
          >
            <div className="px-4 py-4 space-y-1">
              {[...mobileLinks, ...authLinks].map((link) => (
                <motion.button
                  key={link.to}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setIsOpen(false)}
                  className="w-full"
                >
                  <Link
                    to={link.to}
                    className="flex items-center gap-3 px-4 py-3 text-slate-200 hover:bg-white/5 rounded-lg transition-colors"
                  >
                    {link.icon}
                    <span className="font-medium">{link.label}</span>
                  </Link>
                </motion.button>
              ))}
              <div className="pt-3 border-t border-white/10 mt-2">
                {user ? (
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-300 hover:bg-red-500/10 rounded-lg transition-colors"
                  >
                    <LogOut size={18} />
                    <span className="font-medium">Logout</span>
                  </button>
                ) : (
                  <div className="space-y-2">
                    <Link
                      to="/login"
                      onClick={() => setIsOpen(false)}
                      className="block text-center w-full px-4 py-3 text-slate-200 border border-white/10 rounded-lg"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setIsOpen(false)}
                      className="block text-center w-full px-4 py-3 font-medium bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-lg shadow-lg shadow-cyan-500/25"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
export { Navbar as default };
