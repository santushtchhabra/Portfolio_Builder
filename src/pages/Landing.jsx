import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import {
  Palette,
  Zap,
  Smartphone,
  FileText,
  Download,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Eye,
  Wand2,
} from "lucide-react";
import PortfolioPreview from "../templates/PortfolioPreview";
import { samplePortfolio } from "../utils/sampleData";
const features = [
  {
    icon: Palette,
    title: "Beautiful Templates",
    desc: "Choose from professionally designed portfolio templates crafted for developers, designers, and creators.",
    color: "from-pink-500 to-rose-500",
  },
  {
    icon: Zap,
    title: "Build in Minutes",
    desc: "Enter your information once and let the builder handle the structure, layout and styling.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Smartphone,
    title: "Fully Responsive",
    desc: "Your portfolio automatically adapts to phones, tablets and desktop screens perfectly.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: FileText,
    title: "ATS Resume Built-in",
    desc: "Generate an ATS-friendly resume with one click from your portfolio data. Never retype anything.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: Download,
    title: "PDF Download",
    desc: "Download your resume as a PDF in seconds. Data stays local \u2014 nothing on our servers.",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: ShieldCheck,
    title: "Secure by Default",
    desc: "Firebase authentication with Google + email OTP. Your data is protected and yours.",
    color: "from-indigo-500 to-blue-600",
  },
];
const templatesList = [
  {
    id: "minimal",
    name: "Minimal",
    tag: "Warm & editorial",
    desc: "Terracotta on warm paper with an oversized serif name and numbered sections. Fast, focused, timeless.",
    accent: "from-orange-600 to-red-700",
  },
  {
    id: "professional",
    name: "Professional",
    tag: "Big-4 / enterprise ready",
    desc: "Deep ink-navy rail with a brushed-gold accent and metric strip \u2014 built like an annual report.",
    accent: "from-amber-400 to-yellow-600",
  },
  {
    id: "creative-a",
    name: "Creative A",
    tag: "Gallery · Light",
    desc: "Cream paper, coral & plum, editorial serif headings, offset gallery cards and a marquee strip.",
    accent: "from-rose-500 to-orange-500",
  },
  {
    id: "creative-b",
    name: "Creative B",
    tag: "Neon Studio · Dark",
    desc: "Midnight canvas with violet-to-cyan glow, glass bento project grid and a glowing career timeline.",
    accent: "from-violet-500 to-cyan-400",
  },
];
function Landing() {
   const { user } = useAuth();
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-x-hidden">
      {/* HERO */}
      <section className="relative pt-32 pb-20 px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-blue-600/20 blur-[140px]" />
          <div className="absolute top-40 right-0 w-[400px] h-[400px] rounded-full bg-cyan-500/10 blur-[120px]" />
        </div>
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur text-sm text-slate-200 mb-8"
          >
            <Sparkles size={14} className="text-cyan-300" />
            Build your portfolio in minutes
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-tight"
          >
            Create a portfolio{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-cyan-300 bg-clip-text text-transparent">
              that stands out.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
          >
            Build a professional portfolio without worrying about design or coding. Choose a
            template, add your information, customize it, and showcase your work.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
               to={user ? "/builder" : "/signup"}
              className="group px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/40 hover:shadow-cyan-500/60 hover:scale-[1.03] transition-all inline-flex items-center justify-center gap-2"
            >
              <Wand2 size={18} className="group-hover:rotate-12 transition-transform" />
              Generate My Portfolio
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="#templates"
              className="px-8 py-3.5 rounded-xl border border-white/10 bg-slate-900/40 text-slate-300 font-medium hover:bg-slate-800/50 hover:text-white hover:border-white/20 transition-all inline-flex items-center justify-center gap-2"
            >
              <Eye size={18} />
              Explore Templates
            </a>
          </motion.div>

          {/* Highlighted Resume Builder option */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-8 mx-auto max-w-2xl rounded-2xl p-[1.5px] bg-gradient-to-r from-emerald-400/60 via-teal-300/50 to-emerald-400/60"
          >
            <div className="rounded-[15px] bg-slate-950/80 backdrop-blur px-5 py-4 flex flex-col sm:flex-row items-center gap-4 justify-between">
              <div className="flex items-center gap-3 text-left">
                <div className="relative">
                  <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <FileText size={19} className="text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-amber-300 text-slate-900 shadow">
                    New
                  </span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">
                    Resume Builder — <span className="text-emerald-300">ATS-Friendly</span>
                  </p>
                  <p className="text-slate-400 text-xs mt-0.5">
                    Generate, live-preview &amp; download your resume as PDF. Includes
                    portfolio-link toggle.
                  </p>
                </div>
              </div>
              <Link
                 to={user ? "/resume" : "/signup"}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:scale-[1.03] transition-all whitespace-nowrap"
              >
                Build My Resume
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-[0.25em] text-cyan-400 uppercase mb-3">
              Features
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything you need to build your portfolio
            </h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Create a professional online presence without spending hours designing a website from
              scratch.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors"
              >
                <div
                  className={`h-11 w-11 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center shadow-lg mb-4`}
                >
                  <f.icon size={20} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TEMPLATES */}
      <section
        id="templates"
        className="relative py-20 px-4 bg-gradient-to-b from-transparent to-slate-900/50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold tracking-[0.25em] text-cyan-400 uppercase mb-3">
              Templates
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">Start with a design you love</h2>
            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
              Pick a template and customize it with your own content. Live preview shows exactly
              what you get.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {templatesList.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group rounded-2xl border border-white/10 bg-slate-900/60 overflow-hidden hover:border-cyan-400/40 transition-all"
              >
                <div className="relative overflow-hidden h-[320px] bg-white">
                  <div className="absolute inset-0 origin-top-left scale-[0.35] w-[280%] h-[280%] pointer-events-none">
                    <PortfolioPreview
                      data={{ ...samplePortfolio, templateId: t.id }}
                      templateId={t.id}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                </div>
                <div className="p-6 text-center relative">
                  <div
                    className={`inline-block h-1 w-12 rounded-full bg-gradient-to-r ${t.accent} mb-3`}
                  />
                  <h3 className="text-xl font-bold text-white">{t.name}</h3>
                  <p className="text-xs font-medium text-cyan-300 mt-0.5 uppercase tracking-widest">
                    {t.tag}
                  </p>
                  <p className="text-sm text-slate-400 mt-3 leading-relaxed">{t.desc}</p>
                  <Link
                    to="/templates"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-white group-hover:text-cyan-300 transition-colors"
                  >
                    Select {t.name}{" "}
                    <ArrowRight
                      size={14}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-br from-slate-800/60 to-slate-900/70 p-10 md:p-14 text-center relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to build your portfolio?</h2>
            <p className="mt-4 text-slate-300 max-w-xl mx-auto">
              Turn your skills, projects and experience into a portfolio that represents you — in
              less than 5 minutes.
            </p>
            <Link
               to={user ? "/dashboard" : "/signup"}
              className="mt-8 inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:scale-[1.03] hover:shadow-cyan-500/40 transition-all"
            >
              <Wand2 size={18} />
              Generate My Portfolio — Free
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
export { Landing as default };
