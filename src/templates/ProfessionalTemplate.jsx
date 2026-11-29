import { Mail, MapPin, Phone, Globe, ExternalLink, Award, BarChart3 } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../components/BrandIcons";
function ProfessionalTemplate({ data }) {
  const accent = data.themeColor || "#B08628";
  return (
    <div
      className="min-h-screen grid @md:grid-cols-[300px_1fr]"
      style={{ backgroundColor: "#FBF9F5" }}
    >
      {/* ================= RAIL ================= */}
      <aside className="relative text-white px-8 py-10" style={{ backgroundColor: "#12212F" }}>
        <div
          className="absolute inset-x-0 top-0 h-1"
          style={{ background: `linear-gradient(90deg, ${accent}, ${accent}55)` }}
        />
        <div className="sticky top-0">
          {data.avatar ? (
            <img
              src={data.avatar}
              alt={data.fullName}
              className="w-28 h-28 rounded-md object-cover border border-white/15 shadow-lg"
            />
          ) : (
            <div
              className="w-28 h-28 rounded-md flex items-center justify-center text-4xl font-serif"
              style={{ backgroundColor: accent, color: "#12212F" }}
            >
              {data.fullName?.[0] || "A"}
            </div>
          )}

          <h1 className="mt-5 text-2xl font-semibold leading-tight">
            {data.fullName || "Your Name"}
          </h1>
          <p className="text-sm mt-1" style={{ color: accent }}>
            {data.title || "Your Title"}
          </p>

          <div className="mt-6 h-px w-12" style={{ backgroundColor: accent }} />

          {/* Contact */}
          <div className="mt-6 space-y-2.5 text-[13px]">
            <RailHead>Contact</RailHead>
            {data.email && (
              <Row icon={<Mail size={13} />} accent={accent}>
                <a href={`mailto:${data.email}`} className="hover:text-white break-all">
                  {data.email}
                </a>
              </Row>
            )}
            {data.phone && (
              <Row icon={<Phone size={13} />} accent={accent}>
                {data.phone}
              </Row>
            )}
            {data.location && (
              <Row icon={<MapPin size={13} />} accent={accent}>
                {data.location}
              </Row>
            )}
            {data.social.website && (
              <Row icon={<Globe size={13} />} accent={accent}>
                <a
                  href={data.social.website}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white break-all"
                >
                  Website
                </a>
              </Row>
            )}
            {data.social.linkedin && (
              <Row icon={<LinkedinIcon size={13} />} accent={accent}>
                <a
                  href={data.social.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white break-all"
                >
                  LinkedIn
                </a>
              </Row>
            )}
            {data.social.github && (
              <Row icon={<GithubIcon size={13} />} accent={accent}>
                <a
                  href={data.social.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white break-all"
                >
                  GitHub
                </a>
              </Row>
            )}
            {data.social.twitter && (
              <Row icon={<TwitterIcon size={13} />} accent={accent}>
                <a
                  href={data.social.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white break-all"
                >
                  Twitter
                </a>
              </Row>
            )}
          </div>

          {/* Skills with bars */}
          {data.skills.length > 0 && (
            <div className="mt-8">
              <RailHead>Core Competencies</RailHead>
              <div className="space-y-3.5 mt-3">
                {data.skills.map((g, gi) => (
                  <div key={g.category}>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-white/60 mb-1.5">
                      {g.category}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {g.items.map((s) => (
                        <span
                          key={s}
                          className="text-[11px] px-2 py-1 rounded-sm border border-white/10 text-white/85"
                          style={{ backgroundColor: gi % 2 ? "#ffffff0a" : `${accent}1f` }}
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Certifications */}
          {data.certificates.length > 0 && (
            <div className="mt-8">
              <RailHead>Credentials</RailHead>
              <div className="space-y-3 mt-3">
                {data.certificates.map((c) => (
                  <div key={c.id} className="flex gap-2.5">
                    <Award size={13} className="mt-0.5 flex-shrink-0" style={{ color: accent }} />
                    <div>
                      <p className="text-[13px] font-medium leading-tight">{c.title}</p>
                      <p className="text-[11px] text-white/55 mt-0.5">
                        {c.issuer} · {c.date}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* ================= BODY ================= */}
      <main className="px-8 @md:px-12 py-12">
        {/* Summary + metrics */}
        {data.bio && (
          <section>
            <Eyebrow accent={accent}>Executive Summary</Eyebrow>
            <p className="mt-4 text-[17px] leading-relaxed text-stone-700 max-w-3xl">{data.bio}</p>
          </section>
        )}

        {/* Metric strip */}
        <div className="mt-8 grid grid-cols-2 @sm:grid-cols-4 border-y border-stone-300/70 divide-x divide-stone-300/70">
          {[
            { k: "Experience", v: `${data.experiences.length}+ roles` },
            { k: "Projects", v: `${data.projects.length} shipped` },
            { k: "Education", v: `${data.education.length} degrees` },
            { k: "Credentials", v: `${data.certificates.length} certs` },
          ].map((m) => (
            <div key={m.k} className="py-5 px-4">
              <p className="text-[10px] uppercase tracking-[0.25em] text-stone-500">{m.k}</p>
              <p className="mt-1.5 font-serif text-xl text-stone-900">{m.v}</p>
            </div>
          ))}
        </div>

        {/* Experience */}
        {data.experiences.length > 0 && (
          <section className="mt-12">
            <Eyebrow accent={accent}>Professional Experience</Eyebrow>
            <div className="mt-6 space-y-8">
              {data.experiences.map((exp) => (
                <div key={exp.id} className="grid @md:grid-cols-[160px_1fr] gap-4 @md:gap-8">
                  <div>
                    <div
                      className="inline-block text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-sm font-semibold"
                      style={{ backgroundColor: accent, color: "#12212F" }}
                    >
                      {exp.duration}
                    </div>
                    <p className="mt-2 text-sm font-semibold text-stone-900">{exp.company}</p>
                    {exp.location && <p className="text-xs text-stone-500">{exp.location}</p>}
                  </div>
                  <div className="border-l border-stone-300/70 pl-6">
                    <h3 className="text-lg font-semibold text-stone-900">{exp.role}</h3>
                    <p className="mt-2 text-stone-700 text-[15px] leading-relaxed whitespace-pre-line">
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.projects.length > 0 && (
          <section className="mt-12">
            <Eyebrow accent={accent}>Selected Projects</Eyebrow>
            <div className="mt-6 grid @sm:grid-cols-2 gap-4">
              {data.projects.map((p) => (
                <div
                  key={p.id}
                  className="group border border-stone-200 rounded-sm p-5 bg-white hover:border-stone-400 hover:shadow-[0_16px_35px_-22px_rgba(18,33,47,0.4)] transition-all"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-stone-900 text-[15px]">{p.name}</h3>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-stone-400 hover:text-stone-900 transition-colors"
                      >
                        <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">{p.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {p.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-stone-100 text-stone-600"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {data.education.length > 0 && (
          <section className="mt-12">
            <Eyebrow accent={accent}>Education</Eyebrow>
            <div className="mt-6 divide-y divide-stone-200 border-y border-stone-200">
              {data.education.map((ed) => (
                <div
                  key={ed.id}
                  className="py-4 grid @md:grid-cols-[1fr_auto] gap-2 items-baseline"
                >
                  <div>
                    <h3 className="font-semibold text-stone-900">{ed.degree}</h3>
                    <p className="text-sm text-stone-600">{ed.institution}</p>
                  </div>
                  <div className="flex gap-4 text-xs text-stone-500 font-medium">
                    <span>{ed.duration}</span>
                    {ed.gpa && <span>GPA {ed.gpa}</span>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills text line */}
        {data.skills.length > 0 && (
          <section className="mt-12">
            <Eyebrow accent={accent}>Technical Competencies</Eyebrow>
            <div className="mt-4 grid @sm:grid-cols-2 gap-x-10 gap-y-2">
              {data.skills.map((g) => (
                <div key={g.category} className="flex gap-3 text-[13px]">
                  <span className="font-semibold text-stone-900 w-28 flex-shrink-0">
                    {g.category}
                  </span>
                  <span className="text-stone-600">{g.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        <footer className="mt-14 pt-6 border-t border-stone-200 flex items-center gap-2 text-xs text-stone-500">
          <BarChart3 size={13} style={{ color: accent }} />
          <span>
            {data.fullName} — Curriculum Vitae · Updated {/* @__PURE__ */ new Date().getFullYear()}
          </span>
        </footer>
      </main>
    </div>
  );
}
function RailHead({ children }) {
  return (
    <p className="text-[10px] uppercase tracking-[0.28em] text-white/45 font-semibold mb-2">
      {children}
    </p>
  );
}
function Row({ icon, accent, children }) {
  return (
    <div className="flex items-start gap-2.5 text-white/80">
      <span className="mt-0.5 flex-shrink-0" style={{ color: accent }}>
        {icon}
      </span>
      <span className="leading-snug">{children}</span>
    </div>
  );
}
function Eyebrow({ accent, children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-3 w-[3px] rounded-full" style={{ backgroundColor: accent }} />
      <h2 className="text-[11px] uppercase tracking-[0.32em] font-semibold text-stone-500">
        {children}
      </h2>
      <div className="flex-1 h-px bg-stone-200" />
    </div>
  );
}
export { ProfessionalTemplate as default };
