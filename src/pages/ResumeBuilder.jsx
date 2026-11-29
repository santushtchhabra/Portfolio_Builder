import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  User,
  Briefcase,
  GraduationCap,
  FolderKanban,
  Award,
  FileText,
  Download,
  Plus,
  Trash2,
  RefreshCw,
  Check,
  Link2,
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";
import ATSResume from "../resumeTemplates/ATSResume";

const tabs = [
  { id: "basic", label: "Contact", icon: User },
  { id: "summary", label: "Summary", icon: FileText },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "skills", label: "Skills", icon: FileText },
];
const uid = () => Math.random().toString(36).slice(2, 10);
function ResumeBuilder() {
  const { resume, updateResume, syncFromPortfolio, portfolio } = usePortfolio();
  const [activeTab, setActiveTab] = useState("basic");
  const [downloading, setDownloading] = useState(false);
  const resumeRef = useRef(null);
  // Uses the browser's print engine ("Save as PDF").
  // The result contains real selectable text, so ATS parsers can read it.
  // This avoids html2canvas, which cannot parse Tailwind v4 oklch() colors.
  const handleDownload = () => {
    const previousTitle = document.title;
    const fileBase = (resume.fullName || "Resume").trim().replace(/\s+/g, "_");
    document.title = `${fileBase}_Resume`; // suggested PDF file name

    const restore = () => {
      document.title = previousTitle;
      setDownloading(false);
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    setDownloading(true);
    window.print();
  };
  const inputClass =
    "w-full px-3 py-2.5 rounded-lg bg-slate-950/50 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 text-sm";
  const addExperience = () => {
    const newExp = {
      id: uid(),
      company: "",
      role: "",
      duration: "",
      description: "",
    };
    updateResume({ experiences: [...resume.experiences, newExp] });
  };
  const updateExp = (id, field, value) => {
    updateResume({
      experiences: resume.experiences.map((e) =>
        e.id === id ? { ...e, [field]: value } : e,
      ),
    });
  };
  const removeExp = (id) =>
    updateResume({
      experiences: resume.experiences.filter((e) => e.id !== id),
    });
  const addEducation = () => {
    const newEd = {
      id: uid(),
      institution: "",
      degree: "",
      duration: "",
      gpa: "",
    };
    updateResume({ education: [...resume.education, newEd] });
  };
  const updateEd = (id, field, value) => {
    updateResume({
      education: resume.education.map((e) =>
        e.id === id ? { ...e, [field]: value } : e,
      ),
    });
  };
  const removeEd = (id) =>
    updateResume({ education: resume.education.filter((e) => e.id !== id) });
  const addProject = () => {
    const newP = { id: uid(), name: "", description: "", technologies: [] };
    updateResume({ projects: [...resume.projects, newP] });
  };
  const updateProj = (id, field, value) => {
    updateResume({
      projects: resume.projects.map((p) =>
        p.id === id ? { ...p, [field]: value } : p,
      ),
    });
  };
  const removeProj = (id) =>
    updateResume({ projects: resume.projects.filter((p) => p.id !== id) });
  const addCert = () => {
    const newC = { id: uid(), title: "", issuer: "", date: "" };
    updateResume({ certificates: [...resume.certificates, newC] });
  };
  const updateCert = (id, field, value) => {
    updateResume({
      certificates: resume.certificates.map((c) =>
        c.id === id ? { ...c, [field]: value } : c,
      ),
    });
  };
  const removeCert = (id) =>
    updateResume({
      certificates: resume.certificates.filter((c) => c.id !== id),
    });
  return (
    <div className="min-h-screen bg-slate-950 pt-24 pb-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
              <FileText size={22} className="text-emerald-400" /> ATS Resume
              Builder
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Data stays in your browser (localStorage). Never uploaded to
              Firebase.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={syncFromPortfolio}
              className="px-4 py-2 rounded-lg border border-white/10 text-white hover:bg-white/5 flex items-center gap-2 text-sm"
            >
              <RefreshCw size={16} /> Import from Portfolio
            </button>
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-medium flex items-center gap-2 text-sm shadow-lg shadow-emerald-500/25 disabled:opacity-50"
            >
              <Download size={16} />
              {downloading ? "Generating PDF..." : "Download PDF"}
            </button>
          </div>
        </div>

        {/* Portfolio link toggle */}
        {portfolio.username && (
          <div className="mb-6 p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-300">
                <Link2 size={16} />
              </div>
              <div>
                <p className="text-white text-sm font-medium">
                  Add portfolio link to resume?
                </p>
                <p className="text-xs text-slate-400">
                  {window.location.origin}/p/{portfolio.username}
                </p>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={resume.includePortfolioLink}
                onChange={(e) =>
                  updateResume({
                    includePortfolioLink: e.target.checked,
                    portfolioUrl: `${window.location.origin}/p/${portfolio.username}`,
                  })
                }
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-700 rounded-full peer peer-checked:bg-emerald-500 transition-colors relative after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
            </label>
          </div>
        )}

        <div className="grid lg:grid-cols-[260px_1fr] gap-6">
          <aside className="lg:sticky lg:top-24 lg:self-start space-y-1 rounded-xl border border-white/10 bg-slate-900/40 p-2 h-fit">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === t.id ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/10 text-emerald-200 border border-emerald-400/20" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}
              >
                <t.icon size={16} />
                {t.label}
              </button>
            ))}
          </aside>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="rounded-xl border border-white/10 bg-slate-900/40 p-6 space-y-4 min-h-[500px]">
              {activeTab === "basic" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <h2 className="text-lg font-semibold text-white">
                    Contact Information
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Full Name">
                      <input
                        className={inputClass}
                        value={resume.fullName}
                        onChange={(e) =>
                          updateResume({ fullName: e.target.value })
                        }
                        placeholder="John Doe"
                      />
                    </Field>
                    <Field label="Title">
                      <input
                        className={inputClass}
                        value={resume.title}
                        onChange={(e) =>
                          updateResume({ title: e.target.value })
                        }
                        placeholder="Senior Software Engineer"
                      />
                    </Field>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Email">
                      <input
                        className={inputClass}
                        value={resume.email}
                        onChange={(e) =>
                          updateResume({ email: e.target.value })
                        }
                        placeholder="you@example.com"
                      />
                    </Field>
                    <Field label="Phone">
                      <input
                        className={inputClass}
                        value={resume.phone}
                        onChange={(e) =>
                          updateResume({ phone: e.target.value })
                        }
                        placeholder="+1 555 123 4567"
                      />
                    </Field>
                  </div>
                  <Field label="Location">
                    <input
                      className={inputClass}
                      value={resume.location}
                      onChange={(e) =>
                        updateResume({ location: e.target.value })
                      }
                      placeholder="City, State"
                    />
                  </Field>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Website">
                      <input
                        className={inputClass}
                        value={resume.website || ""}
                        onChange={(e) =>
                          updateResume({ website: e.target.value })
                        }
                        placeholder="yourdomain.com"
                      />
                    </Field>
                    <Field label="LinkedIn">
                      <input
                        className={inputClass}
                        value={resume.linkedin || ""}
                        onChange={(e) =>
                          updateResume({ linkedin: e.target.value })
                        }
                        placeholder="linkedin.com/in/you"
                      />
                    </Field>
                  </div>
                  <Field label="GitHub">
                    <input
                      className={inputClass}
                      value={resume.github || ""}
                      onChange={(e) => updateResume({ github: e.target.value })}
                      placeholder="github.com/you"
                    />
                  </Field>
                </motion.div>
              )}

              {activeTab === "summary" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h2 className="text-lg font-semibold text-white mb-4">
                    Professional Summary
                  </h2>
                  <textarea
                    rows={10}
                    className={inputClass}
                    value={resume.summary}
                    onChange={(e) => updateResume({ summary: e.target.value })}
                    placeholder="A concise 3-4 sentence summary highlighting your experience, key strengths, and career goals. Use bullet points (•) for achievements — this improves ATS readability."
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    Tip: Use lines starting with "•" for bullet points — they'll
                    be preserved in PDF.
                  </p>
                </motion.div>
              )}

              {activeTab === "experience" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-white">
                      Experience
                    </h2>
                    <button
                      onClick={addExperience}
                      className="text-sm flex items-center gap-1 text-emerald-300 hover:text-emerald-200"
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                  {resume.experiences.map((exp, idx) => (
                    <div
                      key={exp.id}
                      className="p-4 rounded-lg border border-white/10 bg-slate-950/30 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-emerald-300">
                          Experience #{idx + 1}
                        </span>
                        <button
                          onClick={() => removeExp(exp.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          className={inputClass}
                          placeholder="Role"
                          value={exp.role}
                          onChange={(e) =>
                            updateExp(exp.id, "role", e.target.value)
                          }
                        />
                        <input
                          className={inputClass}
                          placeholder="Company"
                          value={exp.company}
                          onChange={(e) =>
                            updateExp(exp.id, "company", e.target.value)
                          }
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          className={inputClass}
                          placeholder="Duration (e.g. 2022 - Present)"
                          value={exp.duration}
                          onChange={(e) =>
                            updateExp(exp.id, "duration", e.target.value)
                          }
                        />
                        <input
                          className={inputClass}
                          placeholder="Location"
                          value={exp.location || ""}
                          onChange={(e) =>
                            updateExp(exp.id, "location", e.target.value)
                          }
                        />
                      </div>
                      <textarea
                        rows={4}
                        className={inputClass}
                        placeholder="Use • for bullets, e.g.:&#10;• Led team of 5 engineers delivering X&#10;• Reduced latency by 40% via..."
                        value={exp.description}
                        onChange={(e) =>
                          updateExp(exp.id, "description", e.target.value)
                        }
                      />
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "projects" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-white">
                      Projects
                    </h2>
                    <button
                      onClick={addProject}
                      className="text-sm flex items-center gap-1 text-emerald-300 hover:text-emerald-200"
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                  {resume.projects.map((p, idx) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-lg border border-white/10 bg-slate-950/30 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-emerald-300">
                          Project #{idx + 1}
                        </span>
                        <button
                          onClick={() => removeProj(p.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          className={inputClass}
                          placeholder="Project name"
                          value={p.name}
                          onChange={(e) =>
                            updateProj(p.id, "name", e.target.value)
                          }
                        />
                        <input
                          className={inputClass}
                          placeholder="Link (optional)"
                          value={p.link || ""}
                          onChange={(e) =>
                            updateProj(p.id, "link", e.target.value)
                          }
                        />
                      </div>
                      <textarea
                        rows={3}
                        className={inputClass}
                        placeholder="Description"
                        value={p.description}
                        onChange={(e) =>
                          updateProj(p.id, "description", e.target.value)
                        }
                      />
                      <input
                        className={inputClass}
                        placeholder="Technologies (comma-separated)"
                        value={p.technologies.join(", ")}
                        onChange={(e) =>
                          updateProj(
                            p.id,
                            "technologies",
                            e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          )
                        }
                      />
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "education" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-white">
                      Education
                    </h2>
                    <button
                      onClick={addEducation}
                      className="text-sm flex items-center gap-1 text-emerald-300 hover:text-emerald-200"
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                  {resume.education.map((ed, idx) => (
                    <div
                      key={ed.id}
                      className="p-4 rounded-lg border border-white/10 bg-slate-950/30 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-emerald-300">
                          Education #{idx + 1}
                        </span>
                        <button
                          onClick={() => removeEd(ed.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <input
                        className={inputClass}
                        placeholder="Degree"
                        value={ed.degree}
                        onChange={(e) =>
                          updateEd(ed.id, "degree", e.target.value)
                        }
                      />
                      <input
                        className={inputClass}
                        placeholder="Institution"
                        value={ed.institution}
                        onChange={(e) =>
                          updateEd(ed.id, "institution", e.target.value)
                        }
                      />
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          className={inputClass}
                          placeholder="Duration"
                          value={ed.duration}
                          onChange={(e) =>
                            updateEd(ed.id, "duration", e.target.value)
                          }
                        />
                        <input
                          className={inputClass}
                          placeholder="GPA (optional)"
                          value={ed.gpa || ""}
                          onChange={(e) =>
                            updateEd(ed.id, "gpa", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "certificates" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-white">
                      Certifications
                    </h2>
                    <button
                      onClick={addCert}
                      className="text-sm flex items-center gap-1 text-emerald-300 hover:text-emerald-200"
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                  {resume.certificates.map((c, idx) => (
                    <div
                      key={c.id}
                      className="p-4 rounded-lg border border-white/10 bg-slate-950/30 space-y-3"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-semibold text-emerald-300">
                          Certificate #{idx + 1}
                        </span>
                        <button
                          onClick={() => removeCert(c.id)}
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          className={inputClass}
                          placeholder="Title"
                          value={c.title}
                          onChange={(e) =>
                            updateCert(c.id, "title", e.target.value)
                          }
                        />
                        <input
                          className={inputClass}
                          placeholder="Issuer"
                          value={c.issuer}
                          onChange={(e) =>
                            updateCert(c.id, "issuer", e.target.value)
                          }
                        />
                      </div>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <input
                          className={inputClass}
                          placeholder="Date"
                          value={c.date}
                          onChange={(e) =>
                            updateCert(c.id, "date", e.target.value)
                          }
                        />
                        <input
                          className={inputClass}
                          placeholder="Credential URL (optional)"
                          value={c.link || ""}
                          onChange={(e) =>
                            updateCert(c.id, "link", e.target.value)
                          }
                        />
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === "skills" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <h2 className="text-lg font-semibold text-white mb-4">
                    Skills
                  </h2>
                  <textarea
                    rows={8}
                    className={inputClass}
                    value={resume.skills.join(", ")}
                    onChange={(e) =>
                      updateResume({
                        skills: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    placeholder="Comma-separated list: JavaScript, TypeScript, React, Node.js, Python, AWS, Docker..."
                  />
                  <p className="mt-2 text-xs text-slate-500">
                    Tip: Include keywords from the job description to pass ATS
                    filters.
                  </p>
                  {resume.skills.length > 0 && (
                    <div className="mt-4">
                      <p className="text-xs text-slate-400 mb-2">Preview:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {resume.skills.map((s) => (
                          <span
                            key={s}
                            className="text-xs bg-emerald-500/10 text-emerald-200 px-2 py-1 rounded border border-emerald-500/20"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Resume preview */}
            <div className="rounded-xl border border-white/10 bg-slate-200 overflow-hidden">
              <div className="h-10 bg-slate-900 flex items-center px-3 gap-1.5 border-b border-white/10">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
                <div className="flex-1 text-center text-xs text-slate-400 flex items-center justify-center gap-1.5">
                  <Check size={12} className="text-emerald-400" /> ATS-friendly
                  preview
                </div>
              </div>
              <div className="h-[800px] overflow-y-auto p-2 bg-slate-300">
                <div className="shadow-xl">
                  <ATSResume ref={resumeRef} data={resume} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function Field({ label, children }) {
  return (
    <div>
      <label className="block text-sm text-slate-300 mb-1.5">{label}</label>
      {children}
    </div>
  );
}
export { ResumeBuilder as default };
