import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Check, ArrowRight, Eye, Sparkles } from "lucide-react";
import PortfolioPreview from "../templates/PortfolioPreview";
import { samplePortfolio } from "../utils/sampleData";
import { usePortfolio } from "../context/PortfolioContext";
const templates = [
  {
    id: "minimal",
    name: "Minimal",
    tag: "Warm & editorial",
    desc: "Terracotta accent on warm paper with an oversized serif name, numbered sections and hairline rules. Typography-first, single-column, loads fast and puts your work front and center \u2014 great for developers, writers and anyone who values clarity.",
    accent: "from-orange-600 to-red-700",
  },
  {
    id: "professional",
    name: "Professional",
    tag: "Enterprise / Big-4 ready",
    desc: "Deep ink-navy rail with a brushed-gold accent, metric strip and credential list \u2014 designed like an annual report. Built for consulting, finance, senior engineers and corporate environments. Matches what top recruiters expect.",
    accent: "from-amber-400 to-yellow-600",
    badge: "Popular",
  },
  {
    id: "creative-a",
    name: "Creative A",
    tag: "Gallery · Light",
    desc: "Cream paper with coral and deep plum, editorial serif headings, offset gallery cards and a skills marquee. Warm, artsy and elegant — made for designers, photographers and artists.",
    accent: "from-rose-500 to-orange-500",
  },
  {
    id: "creative-b",
    name: "Creative B",
    tag: "Neon Studio · Dark",
    desc: "Midnight canvas with violet-to-cyan glow, a glass bento project grid and a glowing career timeline. Bold, modern and techy — made for developers, motion designers and creative technologists.",
    accent: "from-violet-500 to-cyan-400",
  },
];
function Templates() {
  const [selected, setSelected] = useState("minimal");
  const { updatePortfolio } = usePortfolio();
  const navigate = useNavigate();
  const selectedTemplate = templates.find((t) => t.id === selected);
  const handleUseTemplate = () => {
    updatePortfolio({ templateId: selected });
    navigate("/builder");
  };
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-cyan-300 mb-4"
          >
            <Sparkles size={12} /> Live preview before you commit
          </motion.div>
          <h1 className="text-3xl md:text-5xl font-bold text-white">Choose your template</h1>
          <p className="mt-3 text-slate-400 max-w-xl mx-auto">
            Pick a starting point that matches your style. You can change or customize it later
            anytime.
          </p>
        </div>

        <div className="grid lg:grid-cols-[320px_1fr] gap-6">
          {/* List */}
          <div className="space-y-3">
            {templates.map((t) => (
              <motion.button
                key={t.id}
                whileHover={{ x: 4 }}
                onClick={() => setSelected(t.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${selected === t.id ? "border-cyan-400 bg-cyan-500/10" : "border-white/10 bg-slate-900/60 hover:border-white/20"}`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`h-10 w-10 rounded-lg bg-gradient-to-br ${t.accent} flex-shrink-0`}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-white">{t.name}</h3>
                      {t.badge && (
                        <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-amber-400 text-slate-900">
                          {t.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-cyan-300 mt-0.5">{t.tag}</p>
                    <p className="text-xs text-slate-400 mt-2 leading-relaxed line-clamp-3">
                      {t.desc}
                    </p>
                  </div>
                  {selected === t.id && (
                    <div className="h-6 w-6 rounded-full bg-cyan-400 flex items-center justify-center flex-shrink-0">
                      <Check size={14} className="text-slate-900" />
                    </div>
                  )}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Preview */}
          <div>
            <div className="rounded-2xl border border-white/10 overflow-hidden bg-white">
              <div className="h-11 bg-slate-900 flex items-center px-4 gap-2 border-b border-white/10">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
                <div className="flex-1 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
                  <Eye size={12} /> Previewing:{" "}
                  <span className="text-white font-medium">{selectedTemplate.name}</span>
                </div>
              </div>
              <div className="h-[700px] overflow-y-auto">
                <PortfolioPreview
                  data={{ ...samplePortfolio, templateId: selected }}
                  templateId={selected}
                />
              </div>
            </div>

            <div className="mt-5 p-5 rounded-xl border border-white/10 bg-slate-900/60 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
              <div>
                <h3 className="font-semibold text-white text-lg">{selectedTemplate.name}</h3>
                <p className="text-sm text-slate-400 mt-0.5">{selectedTemplate.desc}</p>
              </div>
              <button
                onClick={handleUseTemplate}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all inline-flex items-center gap-2 whitespace-nowrap"
              >
                Use this template <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export { Templates as default };
