import { Mail, MapPin, Phone, Globe, Award, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../components/BrandIcons";
import { BRAND } from "../config/brand";
function MinimalTemplate({ data }) {
  const accent = data.themeColor || "#C2410C";
  return (
    <div className="min-h-screen text-stone-900" style={{ backgroundColor: "#FAF8F5" }}>
      {/* ---- Hero ---- */}
      <header className="max-w-5xl mx-auto px-8 pt-14 pb-10">
        <div className="flex items-start justify-between gap-6 border-b border-stone-300/70 pb-3">
          <span className="text-[10px] uppercase tracking-[0.35em] text-stone-500">
            Portfolio / {/* @__PURE__ */ new Date().getFullYear()}
          </span>
          <span className="text-[10px] uppercase tracking-[0.35em]" style={{ color: accent }}>
            Available for work
          </span>
        </div>

        <div className="mt-10 flex flex-col @md:flex-row gap-8 @md:gap-12 items-start">
          {data.avatar ? (
            <img
              src={data.avatar}
              alt={data.fullName}
              className="w-28 h-28 @md:w-36 @md:h-36 object-cover rounded-sm border-4 border-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)]"
            />
          ) : (
            <div
              className="w-28 h-28 @md:w-36 @md:h-36 rounded-sm border-4 border-white shadow-[0_10px_30px_-12px_rgba(0,0,0,0.25)] flex items-center justify-center text-5xl font-serif"
              style={{ backgroundColor: accent, color: "#FAF8F5" }}
            >
              {data.fullName?.[0] || "A"}
            </div>
          )}

          <div className="flex-1">
            <h1 className="font-serif text-5xl @md:text-7xl leading-[0.95] tracking-tight text-stone-900">
              {data.fullName || "Your Name"}
            </h1>
            <p className="mt-3 text-lg @md:text-xl font-medium" style={{ color: accent }}>
              {data.title || "Your Title"}
            </p>
            {data.bio && (
              <p className="mt-5 text-stone-700 leading-relaxed max-w-2xl text-[15px]">
                {data.bio}
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-600">
              {data.email && (
                <a
                  href={`mailto:${data.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-stone-900"
                >
                  <Mail size={13} style={{ color: accent }} /> {data.email}
                </a>
              )}
              {data.phone && (
                <span className="inline-flex items-center gap-1.5">
                  <Phone size={13} style={{ color: accent }} /> {data.phone}
                </span>
              )}
              {data.location && (
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={13} style={{ color: accent }} /> {data.location}
                </span>
              )}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {data.social.github && (
                <a
                  href={data.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-stone-700 text-xs border border-stone-200 hover:border-stone-400 hover:-translate-y-0.5 transition-all"
                >
                  <GithubIcon size={12} /> GitHub
                </a>
              )}
              {data.social.linkedin && (
                <a
                  href={data.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-stone-700 text-xs border border-stone-200 hover:border-stone-400 hover:-translate-y-0.5 transition-all"
                >
                  <LinkedinIcon size={12} /> LinkedIn
                </a>
              )}
              {data.social.twitter && (
                <a
                  href={data.social.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white text-stone-700 text-xs border border-stone-200 hover:border-stone-400 hover:-translate-y-0.5 transition-all"
                >
                  <TwitterIcon size={12} /> Twitter
                </a>
              )}
              {data.social.website && (
                <a
                  href={data.social.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-white text-xs hover:-translate-y-0.5 transition-all"
                  style={{ backgroundColor: accent }}
                >
                  <Globe size={12} /> Website
                </a>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-8 pb-16">
        {/* ---- Experience ---- */}
        {data.experiences.length > 0 && (
          <Section label="Experience" num="01" accent={accent}>
            <div className="space-y-8">
              {data.experiences.map((exp) => (
                <div key={exp.id} className="grid @md:grid-cols-[180px_1fr] gap-4 @md:gap-8 group">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-stone-500">
                      {exp.duration}
                    </p>
                    <p className="text-sm font-semibold text-stone-900 mt-1">{exp.company}</p>
                    {exp.location && (
                      <p className="text-xs text-stone-500 mt-0.5">{exp.location}</p>
                    )}
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-stone-900">{exp.role}</h3>
                    <p className="mt-2 text-stone-700 text-[15px] leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* ---- Projects ---- */}
        {data.projects.length > 0 && (
          <Section label="Selected Work" num="02" accent={accent}>
            <div className="grid @sm:grid-cols-2 gap-5">
              {data.projects.map((p, i) => (
                <a
                  key={p.id}
                  href={p.link || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="group relative bg-white rounded-lg p-6 border border-stone-200 hover:border-stone-400 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.3)] transition-all overflow-hidden"
                >
                  <div
                    className="absolute top-0 left-0 h-1 w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
                    style={{ backgroundColor: accent }}
                  />
                  <div className="flex items-start justify-between">
                    <span className="font-serif text-3xl text-stone-200">0{i + 1}</span>
                    <ArrowUpRight
                      size={16}
                      className="text-stone-300 group-hover:text-stone-900 transition-colors"
                    />
                  </div>
                  <h3 className="mt-3 font-semibold text-stone-900">{p.name}</h3>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-sm text-stone-600"
                        style={{ backgroundColor: accent + "14", color: accent }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </Section>
        )}

        {/* ---- Skills ---- */}
        {data.skills.length > 0 && (
          <Section label="Capabilities" num="03" accent={accent}>
            <div className="grid @sm:grid-cols-2 gap-x-12 gap-y-6">
              {data.skills.map((g) => (
                <div key={g.category}>
                  <h4 className="text-xs uppercase tracking-[0.2em] text-stone-500 mb-2">
                    {g.category}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <span
                        key={s}
                        className="text-[13px] px-2.5 py-1 rounded-full bg-white border border-stone-200 text-stone-800"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* ---- Education + Certificates ---- */}
        {(data.education.length > 0 || data.certificates.length > 0) && (
          <div className="grid @md:grid-cols-2 gap-10">
            {data.education.length > 0 && (
              <Section label="Education" num="04" accent={accent} flat>
                <div className="space-y-5">
                  {data.education.map((ed) => (
                    <div
                      key={ed.id}
                      className="border-l-2 pl-4"
                      style={{ borderColor: accent + "40" }}
                    >
                      <h4 className="font-semibold text-stone-900">{ed.degree}</h4>
                      <p className="text-sm text-stone-600 mt-0.5">{ed.institution}</p>
                      <div className="flex gap-3 text-xs text-stone-500 mt-1">
                        <span>{ed.duration}</span>
                        {ed.gpa && <span>· GPA {ed.gpa}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {data.certificates.length > 0 && (
              <Section label="Certifications" num="05" accent={accent} flat>
                <div className="space-y-4">
                  {data.certificates.map((c) => (
                    <div key={c.id} className="flex items-start gap-3">
                      <Award size={15} className="mt-1" style={{ color: accent }} />
                      <div>
                        <p className="text-sm font-semibold text-stone-900">{c.title}</p>
                        <p className="text-xs text-stone-500 mt-0.5">
                          {c.issuer} · {c.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-stone-300/70">
        <div className="max-w-5xl mx-auto px-8 py-8 flex items-center justify-between text-xs text-stone-500">
          <span>
            © {/* @__PURE__ */ new Date().getFullYear()} {data.fullName}
          </span>
          <span className="uppercase tracking-[0.3em]" style={{ color: accent }}>
            {BRAND.name}
          </span>
        </div>
      </footer>
    </div>
  );
}
function Section({ label, num, accent, children, flat }) {
  return (
    <section className={`${flat ? "pt-2" : "py-12 border-t border-stone-300/70"}`}>
      <div className="flex items-baseline gap-3 mb-7">
        <span className="text-xs font-mono" style={{ color: accent }}>
          {num}
        </span>
        <h2 className="font-serif text-2xl text-stone-900">{label}</h2>
        <div className="flex-1 h-px bg-stone-300/70" />
      </div>
      {children}
    </section>
  );
}
export { MinimalTemplate as default };
