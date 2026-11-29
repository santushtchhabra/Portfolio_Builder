import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Briefcase,
  GraduationCap,
  FolderKanban,
  Award,
  Code2,
  Link2,
  Save,
  Eye,
  Plus,
  Trash2,
  Sparkles,
  Check,
  AlertCircle,
  Palette,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { usePortfolio } from "../context/PortfolioContext";
import PortfolioPreview from "../templates/PortfolioPreview";
import { savePortfolio, isUsernameAvailable } from "../firebase/firestore";
const tabs = [
  { id: "basic", label: "Basic Info", icon: User },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "certificates", label: "Certificates", icon: Award },
  { id: "skills", label: "Skills", icon: Code2 },
  { id: "social", label: "Social & Links", icon: Link2 },
  { id: "template", label: "Template", icon: Palette },
];
const uid = () => Math.random().toString(36).slice(2, 10);
function Builder() {
  const { user } = useAuth();
  const { portfolio, updatePortfolio } = usePortfolio();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("basic");
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [usernameStatus, setUsernameStatus] = useState("idle");
  const updateField = (key, value) => {
    updatePortfolio({ [key]: value });
    setSaved(false);
  };
  const handleUsernameChange = async (value) => {
    const clean = value.toLowerCase().replace(/[^a-z0-9-_]/g, "");
    updateField("username", clean);
    if (clean.length < 3) {
      setUsernameStatus("invalid");
      return;
    }
    setUsernameStatus("checking");
    try {
      const existing = portfolio.username;
      const available = await isUsernameAvailable(clean);
      if (clean === existing || available) {
        setUsernameStatus("available");
      } else {
        setUsernameStatus("taken");
      }
    } catch {
      setUsernameStatus("idle");
    }
  };
  const addExperience = () => {
    const newExp = {
      id: uid(),
      company: "",
      role: "",
      duration: "",
      description: "",
      location: "",
    };
    updateField("experiences", [...portfolio.experiences, newExp]);
  };
  const updateExperience = (id, field, value) => {
    updateField(
      "experiences",
      portfolio.experiences.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    );
  };
  const removeExperience = (id) => {
    updateField(
      "experiences",
      portfolio.experiences.filter((e) => e.id !== id),
    );
  };
  const addEducation = () => {
    const newEd = {
      id: uid(),
      institution: "",
      degree: "",
      duration: "",
      gpa: "",
      description: "",
    };
    updateField("education", [...portfolio.education, newEd]);
  };
  const updateEducation = (id, field, value) => {
    updateField(
      "education",
      portfolio.education.map((e) => (e.id === id ? { ...e, [field]: value } : e)),
    );
  };
  const removeEducation = (id) => {
    updateField(
      "education",
      portfolio.education.filter((e) => e.id !== id),
    );
  };
  const addProject = () => {
    const newP = { id: uid(), name: "", description: "", technologies: [], link: "" };
    updateField("projects", [...portfolio.projects, newP]);
  };
  const updateProject = (id, field, value) => {
    updateField(
      "projects",
      portfolio.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    );
  };
  const removeProject = (id) => {
    updateField(
      "projects",
      portfolio.projects.filter((p) => p.id !== id),
    );
  };
  const addCertificate = () => {
    const newC = { id: uid(), title: "", issuer: "", date: "", link: "" };
    updateField("certificates", [...portfolio.certificates, newC]);
  };
  const updateCertificate = (id, field, value) => {
    updateField(
      "certificates",
      portfolio.certificates.map((c) => (c.id === id ? { ...c, [field]: value } : c)),
    );
  };
  const removeCertificate = (id) => {
    updateField(
      "certificates",
      portfolio.certificates.filter((c) => c.id !== id),
    );
  };
  const addSkillCategory = () => {
    const newS = { category: "", items: [] };
    updateField("skills", [...portfolio.skills, newS]);
  };
  const updateSkill = (idx, field, value) => {
    const next = [...portfolio.skills];
    next[idx] = { ...next[idx], [field]: value };
    updateField("skills", next);
  };
  const removeSkillCategory = (idx) => {
    updateField(
      "skills",
      portfolio.skills.filter((_, i) => i !== idx),
    );
  };
 const handleSave = async () => {
  setError("");

  if (!user) {
    setError("You must be logged in");
    return false;
  }

  if (!portfolio.username || portfolio.username.length < 3) {
    setError("Please choose a username of at least 3 characters");
    setActiveTab("basic");
    return false;
  }

  if (usernameStatus === "taken") {
    setError("That username is already taken. Please choose another.");
    setActiveTab("basic");
    return false;
  }

  setSaving(true);

  try {
    const portfolioUrl = `${window.location.origin}/p/${portfolio.username}`;

    await savePortfolio({
      ...portfolio,
      uid: user.uid,
      email: portfolio.email || user.email || "",
      fullName: portfolio.fullName || user.displayName || "",
      portfolioUrl,
    });

    setSaved(true);
    setTimeout(() => setSaved(false), 2500);

    // Save successful
    return true;
  } catch (err) {
    setError(err.message || "Error saving portfolio");

    // Save failed
    return false;
  } finally {
    setSaving(false);
  }
};
const handlePublish = async () => {
  const saveSuccessful = await handleSave();

  if (saveSuccessful) {
    navigate(`/p/${portfolio.username}`);
  }
};
  const palette = [
    { name: "Terracotta", value: "#C2410C" },
    { name: "Brushed Gold", value: "#B08628" },
    { name: "Coral", value: "#E2543C" },
    { name: "Ocean Blue", value: "#2563EB" },
    { name: "Teal", value: "#0D9488" },
    { name: "Emerald", value: "#059669" },
    { name: "Violet", value: "#7C3AED" },
    { name: "Rose", value: "#E11D48" },
    { name: "Slate Ink", value: "#12212F" },
    { name: "Amber", value: "#D97706" },
    { name: "Fuchsia", value: "#C026D3" },
    { name: "Indigo", value: "#4338CA" },
  ];
  const templateOptions = [
    {
      id: "minimal",
      name: "Minimal",
      color: "from-orange-600 to-red-700",
      desc: "Warm paper, terracotta accent, serif editorial.",
    },
    {
      id: "professional",
      name: "Professional",
      color: "from-amber-400 to-yellow-600",
      desc: "Ink-navy rail, gold accent, enterprise-ready.",
    },
    {
      id: "creative-a",
      name: "Creative A",
      color: "from-rose-500 to-orange-500",
      desc: "Cream & coral, editorial gallery (light).",
    },
    {
      id: "creative-b",
      name: "Creative B",
      color: "from-violet-500 to-cyan-400",
      desc: "Midnight glow, bento grid (dark).",
    },
  ];
  const inputClass =
    "w-full px-3 py-2.5 rounded-lg bg-slate-950/50 border border-white/10 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/50 focus:ring-2 focus:ring-cyan-400/20 text-sm";
  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-10 px-4">
      <div className="max-w-9xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
              <Sparkles size={22} className="text-cyan-400" /> Portfolio Builder
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Fill in your details — changes auto-save locally.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowPreview(!showPreview)}
              className="px-4 py-2 rounded-lg border border-white/10 text-white hover:bg-white/5 flex items-center gap-2 text-sm"
            >
              <Eye size={16} /> {showPreview ? "Hide Preview" : "Live Preview"}
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/15 flex items-center gap-2 text-sm disabled:opacity-50"
            >
              {saved ? <Check size={16} className="text-emerald-400" /> : <Save size={16} />}
              {saving ? "Saving..." : saved ? "Saved!" : "Save Draft"}
            </button>
            <button
              onClick={handlePublish}
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium flex items-center gap-2 text-sm shadow-lg shadow-cyan-500/25 disabled:opacity-50"
            >
              {saving ? "Publishing..." : "Publish"}
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm flex items-start gap-2">
            <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid lg:grid-cols-[260px_1fr] gap-6">
          {/* Tabs */}
          <aside className="lg:sticky lg:top-24 lg:self-start space-y-1 rounded-xl border border-white/10 bg-slate-900/40 p-2 h-fit">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === t.id ? "bg-gradient-to-r from-cyan-500/20 to-blue-500/10 text-cyan-200 border border-cyan-400/20" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}
              >
                <t.icon size={16} />
                {t.label}
              </button>
            ))}
          </aside>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Form panel */}
            <div className="rounded-xl border border-white/10 bg-slate-900/40 p-6 space-y-5 min-h-[500px]">
              <AnimatePresence mode="wait">
                {/* Basic Info */}
                {activeTab === "basic" && (
                  <motion.div
                    key="basic"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <h2 className="text-lg font-semibold text-white">Basic Information</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Full Name *">
                        <input
                          className={inputClass}
                          value={portfolio.fullName}
                          onChange={(e) => updateField("fullName", e.target.value)}
                          placeholder="John Doe"
                        />
                      </Field>
                      <Field label="Professional Title *">
                        <input
                          className={inputClass}
                          value={portfolio.title}
                          onChange={(e) => updateField("title", e.target.value)}
                          placeholder="Senior Software Engineer"
                        />
                      </Field>
                    </div>

                    <Field label="Username (your portfolio URL) *">
                      <div className="flex items-center rounded-lg bg-slate-950/50 border border-white/10 focus-within:border-cyan-400/50 focus-within:ring-2 focus-within:ring-cyan-400/20 overflow-hidden">
                        <span className="px-3 text-slate-500 text-sm border-r border-white/10 py-2.5">
                          folioflow.app/p/
                        </span>
                        <input
                          className="flex-1 bg-transparent px-3 py-2.5 text-white text-sm outline-none"
                          value={portfolio.username || ""}
                          onChange={(e) => handleUsernameChange(e.target.value)}
                          placeholder="yourname"
                        />
                        {usernameStatus === "available" && (
                          <Check size={16} className="mr-3 text-emerald-400" />
                        )}
                        {usernameStatus === "taken" && (
                          <AlertCircle size={16} className="mr-3 text-red-400" />
                        )}
                      </div>
                      {usernameStatus === "taken" && (
                        <p className="text-xs text-red-400 mt-1">Username already taken</p>
                      )}
                      {usernameStatus === "invalid" && (
                        <p className="text-xs text-slate-400 mt-1">
                          At least 3 characters (letters, numbers, -, _)
                        </p>
                      )}
                    </Field>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Email">
                        <input
                          className={inputClass}
                          value={portfolio.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          placeholder="you@example.com"
                        />
                      </Field>
                      <Field label="Phone">
                        <input
                          className={inputClass}
                          value={portfolio.phone || ""}
                          onChange={(e) => updateField("phone", e.target.value)}
                          placeholder="+1 (555) 123-4567"
                        />
                      </Field>
                    </div>

                    <Field label="Location">
                      <input
                        className={inputClass}
                        value={portfolio.location || ""}
                        onChange={(e) => updateField("location", e.target.value)}
                        placeholder="San Francisco, CA"
                      />
                    </Field>

                    <Field label="About / Bio">
                      <textarea
                        rows={5}
                        className={inputClass}
                        value={portfolio.bio}
                        onChange={(e) => updateField("bio", e.target.value)}
                        placeholder="A short introduction about yourself..."
                      />
                    </Field>

                    <Field label="Profile Photo URL (optional)">
                      <input
                        className={inputClass}
                        value={portfolio.avatar || ""}
                        onChange={(e) => updateField("avatar", e.target.value)}
                        placeholder="https://..."
                      />
                    </Field>
                  </motion.div>
                )}

                {/* Experience */}
                {activeTab === "experience" && (
                  <motion.div
                    key="experience"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">Work Experience</h2>
                      <button
                        onClick={addExperience}
                        className="text-sm flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                    {portfolio.experiences.map((exp, idx) => (
                      <div
                        key={exp.id}
                        className="p-4 rounded-lg border border-white/10 bg-slate-950/30 space-y-3"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-semibold text-cyan-300">
                            Experience #{idx + 1}
                          </span>
                          <button
                            onClick={() => removeExperience(exp.id)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <input
                            className={inputClass}
                            placeholder="Role / Job Title"
                            value={exp.role}
                            onChange={(e) => updateExperience(exp.id, "role", e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder="Company"
                            value={exp.company}
                            onChange={(e) => updateExperience(exp.id, "company", e.target.value)}
                          />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <input
                            className={inputClass}
                            placeholder="Duration (e.g. 2022 - Present)"
                            value={exp.duration}
                            onChange={(e) => updateExperience(exp.id, "duration", e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder="Location (optional)"
                            value={exp.location || ""}
                            onChange={(e) => updateExperience(exp.id, "location", e.target.value)}
                          />
                        </div>
                        <textarea
                          rows={3}
                          className={inputClass}
                          placeholder="Describe your achievements, responsibilities, metrics..."
                          value={exp.description}
                          onChange={(e) => updateExperience(exp.id, "description", e.target.value)}
                        />
                      </div>
                    ))}
                    {portfolio.experiences.length === 0 && (
                      <button
                        onClick={addExperience}
                        className="w-full py-6 rounded-lg border-2 border-dashed border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors flex items-center justify-center gap-2"
                      >
                        <Plus size={18} /> Add your first experience
                      </button>
                    )}
                  </motion.div>
                )}

                {/* Education */}
                {activeTab === "education" && (
                  <motion.div
                    key="education"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">Education</h2>
                      <button
                        onClick={addEducation}
                        className="text-sm flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                    {portfolio.education.map((ed, idx) => (
                      <div
                        key={ed.id}
                        className="p-4 rounded-lg border border-white/10 bg-slate-950/30 space-y-3"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-semibold text-cyan-300">
                            Education #{idx + 1}
                          </span>
                          <button
                            onClick={() => removeEducation(ed.id)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <input
                          className={inputClass}
                          placeholder="Degree (e.g. B.S. Computer Science)"
                          value={ed.degree}
                          onChange={(e) => updateEducation(ed.id, "degree", e.target.value)}
                        />
                        <input
                          className={inputClass}
                          placeholder="Institution"
                          value={ed.institution}
                          onChange={(e) => updateEducation(ed.id, "institution", e.target.value)}
                        />
                        <div className="grid sm:grid-cols-2 gap-3">
                          <input
                            className={inputClass}
                            placeholder="Duration (e.g. 2018 - 2022)"
                            value={ed.duration}
                            onChange={(e) => updateEducation(ed.id, "duration", e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder="GPA (optional)"
                            value={ed.gpa || ""}
                            onChange={(e) => updateEducation(ed.id, "gpa", e.target.value)}
                          />
                        </div>
                      </div>
                    ))}
                    {portfolio.education.length === 0 && (
                      <button
                        onClick={addEducation}
                        className="w-full py-6 rounded-lg border-2 border-dashed border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors flex items-center justify-center gap-2"
                      >
                        <Plus size={18} /> Add your education
                      </button>
                    )}
                  </motion.div>
                )}

                {/* Projects */}
                {activeTab === "projects" && (
                  <motion.div
                    key="projects"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">Projects</h2>
                      <button
                        onClick={addProject}
                        className="text-sm flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                    {portfolio.projects.map((p, idx) => (
                      <div
                        key={p.id}
                        className="p-4 rounded-lg border border-white/10 bg-slate-950/30 space-y-3"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-semibold text-cyan-300">
                            Project #{idx + 1}
                          </span>
                          <button
                            onClick={() => removeProject(p.id)}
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
                            onChange={(e) => updateProject(p.id, "name", e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder="Link (optional)"
                            value={p.link || ""}
                            onChange={(e) => updateProject(p.id, "link", e.target.value)}
                          />
                        </div>
                        <textarea
                          rows={3}
                          className={inputClass}
                          placeholder="Short description..."
                          value={p.description}
                          onChange={(e) => updateProject(p.id, "description", e.target.value)}
                        />
                        <input
                          className={inputClass}
                          placeholder="Technologies (comma-separated: React, Node, Figma)"
                          value={p.technologies.join(", ")}
                          onChange={(e) =>
                            updateProject(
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
                    {portfolio.projects.length === 0 && (
                      <button
                        onClick={addProject}
                        className="w-full py-6 rounded-lg border-2 border-dashed border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors flex items-center justify-center gap-2"
                      >
                        <Plus size={18} /> Add your first project
                      </button>
                    )}
                  </motion.div>
                )}

                {/* Certificates */}
                {activeTab === "certificates" && (
                  <motion.div
                    key="certificates"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">Certifications</h2>
                      <button
                        onClick={addCertificate}
                        className="text-sm flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
                      >
                        <Plus size={14} /> Add
                      </button>
                    </div>
                    {portfolio.certificates.map((c, idx) => (
                      <div
                        key={c.id}
                        className="p-4 rounded-lg border border-white/10 bg-slate-950/30 space-y-3"
                      >
                        <div className="flex justify-between items-center">
                          <span className="text-xs font-semibold text-cyan-300">
                            Certificate #{idx + 1}
                          </span>
                          <button
                            onClick={() => removeCertificate(c.id)}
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
                            onChange={(e) => updateCertificate(c.id, "title", e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder="Issuer"
                            value={c.issuer}
                            onChange={(e) => updateCertificate(c.id, "issuer", e.target.value)}
                          />
                        </div>
                        <div className="grid sm:grid-cols-2 gap-3">
                          <input
                            className={inputClass}
                            placeholder="Date (e.g. May 2024)"
                            value={c.date}
                            onChange={(e) => updateCertificate(c.id, "date", e.target.value)}
                          />
                          <input
                            className={inputClass}
                            placeholder="Credential URL (optional)"
                            value={c.link || ""}
                            onChange={(e) => updateCertificate(c.id, "link", e.target.value)}
                          />
                        </div>
                      </div>
                    ))}
                    {portfolio.certificates.length === 0 && (
                      <button
                        onClick={addCertificate}
                        className="w-full py-6 rounded-lg border-2 border-dashed border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors flex items-center justify-center gap-2"
                      >
                        <Plus size={18} /> Add a certificate
                      </button>
                    )}
                  </motion.div>
                )}

                {/* Skills */}
                {activeTab === "skills" && (
                  <motion.div
                    key="skills"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold text-white">Skills</h2>
                      <button
                        onClick={addSkillCategory}
                        className="text-sm flex items-center gap-1 text-cyan-300 hover:text-cyan-200"
                      >
                        <Plus size={14} /> Add Category
                      </button>
                    </div>
                    {portfolio.skills.map((group, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-lg border border-white/10 bg-slate-950/30 space-y-3"
                      >
                        <div className="flex justify-between items-center">
                          <input
                            className="flex-1 bg-transparent text-white font-semibold outline-none text-sm"
                            placeholder="Category (e.g. Frontend)"
                            value={group.category}
                            onChange={(e) => updateSkill(idx, "category", e.target.value)}
                          />
                          <button
                            onClick={() => removeSkillCategory(idx)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <input
                          className={inputClass}
                          placeholder="Skills (comma-separated: React, TypeScript, CSS...)"
                          value={group.items.join(", ")}
                          onChange={(e) =>
                            updateSkill(
                              idx,
                              "items",
                              e.target.value
                                .split(",")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            )
                          }
                        />
                      </div>
                    ))}
                    {portfolio.skills.length === 0 && (
                      <button
                        onClick={addSkillCategory}
                        className="w-full py-6 rounded-lg border-2 border-dashed border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors flex items-center justify-center gap-2"
                      >
                        <Plus size={18} /> Add your first skill category
                      </button>
                    )}
                  </motion.div>
                )}

                {/* Social */}
                {activeTab === "social" && (
                  <motion.div
                    key="social"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <h2 className="text-lg font-semibold text-white">Social & Links</h2>
                    {["github", "linkedin", "twitter", "website"].map((key) => (
                      <Field key={key} label={key.charAt(0).toUpperCase() + key.slice(1)}>
                        <input
                          className={inputClass}
                          value={portfolio.social[key] || ""}
                          onChange={(e) =>
                            updateField("social", { ...portfolio.social, [key]: e.target.value })
                          }
                          placeholder={`https://${key}.com/you`}
                        />
                      </Field>
                    ))}
                  </motion.div>
                )}

                {/* Template */}
                {activeTab === "template" && (
                  <motion.div
                    key="template"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="space-y-4"
                  >
                    <h2 className="text-lg font-semibold text-white">Choose Template</h2>
                    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
                      {templateOptions.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => updateField("templateId", t.id)}
                          className={`text-left p-4 rounded-xl border-2 transition-all ${portfolio.templateId === t.id ? "border-cyan-400 bg-cyan-500/10" : "border-white/10 bg-slate-950/30 hover:border-white/20"}`}
                        >
                          <div
                            className={`h-10 w-10 rounded-lg bg-gradient-to-br ${t.color} mb-3`}
                          />
                          <h3 className="font-semibold text-white">{t.name}</h3>
                          <p className="text-xs text-slate-400 mt-1 leading-relaxed">{t.desc}</p>
                          {portfolio.templateId === t.id && (
                            <div className="mt-2 flex items-center gap-1 text-xs text-cyan-300">
                              <Check size={12} /> Selected
                            </div>
                          )}
                        </button>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-white/10">
                      <h3 className="text-sm font-semibold text-white mb-1">Accent color</h3>
                      <p className="text-xs text-slate-400 mb-3">
                        Applies to headings, badges and highlights in your chosen template.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {palette.map((c) => (
                          <button
                            key={c.value}
                            onClick={() => updateField("themeColor", c.value)}
                            title={c.name}
                            className={`h-9 w-9 rounded-full border-2 transition-transform hover:scale-110 ${portfolio.themeColor === c.value ? "border-white ring-2 ring-cyan-400/60 scale-110" : "border-white/15"}`}
                            style={{ backgroundColor: c.value }}
                          />
                        ))}
                        <label
                          className="h-9 w-9 rounded-full border-2 border-dashed border-white/20 flex items-center justify-center cursor-pointer text-slate-400 hover:border-white/40 hover:text-white transition-colors"
                          title="Custom color"
                        >
                          <Palette size={15} />
                          <input
                            type="color"
                            className="absolute h-0 w-0 opacity-0"
                            value={portfolio.themeColor || "#2563eb"}
                            onChange={(e) => updateField("themeColor", e.target.value)}
                          />
                        </label>
                      </div>
                      {portfolio.themeColor && (
                        <button
                          onClick={() => updateField("themeColor", void 0)}
                          className="mt-3 text-xs text-slate-400 hover:text-white underline underline-offset-2"
                        >
                          Reset to template default
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Preview */}
            <div
              className={`rounded-xl border border-white/10 bg-white overflow-hidden ${showPreview ? "block" : "hidden lg:block"}`}
            >
              <div className="h-10 bg-slate-900 flex items-center px-3 gap-1.5 border-b border-white/10">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
                <div className="flex-1 text-center text-xs text-slate-400">Live preview</div>
              </div>
              <div className="h-[720px] overflow-y-auto">
                <PortfolioPreview data={portfolio} templateId={portfolio.templateId} />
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
export { Builder as default };
