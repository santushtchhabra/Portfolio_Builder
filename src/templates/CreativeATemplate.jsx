import { Mail, MapPin, Phone, Award, ArrowUpRight, Globe } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../components/BrandIcons";
import { BRAND } from "../config/brand";

/**
 * CREATIVE A — "Gallery"
 * Cream paper, deep plum ink, coral accent. Editorial art-magazine feel.
 *
 * Responsive via CONTAINER QUERIES (@sm / @md / @xl / @3xl) — the layout adapts
 * to the width of its container, so it works on phones, tablets, desktops AND
 * inside the narrow live-preview panel of the builder.
 */
export default function CreativeATemplate({ data }) {
  const accent = data.themeColor || "#E2543C";
  const ink = "#2B1B3D";
  const cream = "#FDF5EE";

  const nameParts = (data.fullName || "Your Name").split(" ");
  const marquee = [...data.skills.flatMap((s) => s.items).slice(0, 12), "Available for work"];
  const socials = [
    { href: data.social.github, Icon: GithubIcon, label: "GitHub" },
    { href: data.social.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
    { href: data.social.twitter, Icon: TwitterIcon, label: "Twitter" },
    { href: data.social.website, Icon: Globe, label: "Website" },
  ].filter((s) => s.href);

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: cream, color: ink }}>
      {/* ================= HERO ================= */}
      <header className="relative overflow-hidden">
        {/* decorative blobs + fine grid */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-20 h-72 w-72 rounded-full opacity-25 blur-3xl @md:h-[420px] @md:w-[420px]"
          style={{ backgroundColor: accent }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 -left-24 h-60 w-60 rounded-full opacity-15 blur-3xl @md:h-80 @md:w-80"
          style={{ backgroundColor: ink }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `linear-gradient(${ink} 1px, transparent 1px), linear-gradient(90deg, ${ink} 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-5 pt-12 pb-10 @md:px-8 @md:pt-16 @md:pb-14">
          <div className="flex items-center gap-3">
            <div className="h-px w-10" style={{ backgroundColor: accent }} />
            <span
              className="text-[10px] font-medium uppercase tracking-[0.35em] @md:text-[11px] @md:tracking-[0.4em]"
              style={{ color: accent }}
            >
              Portfolio / {new Date().getFullYear()}
            </span>
          </div>

          <div className="mt-8 grid gap-10 @md:mt-10 @md:grid-cols-[1.4fr_1fr] @md:items-end">
            {/* Name + intro */}
            <div className="min-w-0">
              <h1 className="font-serif text-[2.9rem] leading-[0.95] tracking-tight break-words @sm:text-6xl @md:text-7xl @xl:text-8xl">
                {nameParts.map((w, i) => (
                  <span key={i} className={`block ${i === 1 ? "italic" : ""}`}>
                    {w}
                  </span>
                ))}
              </h1>

              <p
                className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] break-words @md:text-sm @md:tracking-[0.25em]"
                style={{ color: ink, borderColor: ink + "22", backgroundColor: "#ffffffaa" }}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: accent }}
                />
                {data.title || "Your Title"}
              </p>

              {data.bio && (
                <p
                  className="mt-6 max-w-xl text-base leading-relaxed @md:text-[17px]"
                  style={{ color: ink + "CC" }}
                >
                  {data.bio}
                </p>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                {data.email && (
                  <a
                    href={`mailto:${data.email}`}
                    className="inline-flex max-w-full items-center gap-2 rounded-full px-4 py-2 text-sm text-white shadow-lg transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: accent, boxShadow: `0 12px 26px -12px ${accent}` }}
                  >
                    <Mail size={13} /> Say hello
                  </a>
                )}
                {data.location && (
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
                    style={{ borderColor: ink + "1F", color: ink + "CC" }}
                  >
                    <MapPin size={13} /> {data.location}
                  </span>
                )}
                {data.phone && (
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm"
                    style={{ borderColor: ink + "1F", color: ink + "CC" }}
                  >
                    <Phone size={13} /> {data.phone}
                  </span>
                )}
              </div>
            </div>

            {/* Poster card */}
            <div className="relative mx-auto w-full max-w-xs @md:mx-0 @md:max-w-none">
              <div
                aria-hidden
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-[2px] @md:translate-x-3 @md:translate-y-3"
                style={{ backgroundColor: accent }}
              />
              <div className="relative bg-white p-3 shadow-[0_25px_60px_-25px_rgba(43,27,61,0.45)]">
                {data.avatar ? (
                  <img
                    src={data.avatar}
                    alt={data.fullName}
                    className="h-64 w-full object-cover @md:h-[300px]"
                  />
                ) : (
                  <div
                    className="flex h-64 w-full items-center justify-center font-serif text-7xl text-white @md:h-[300px] @md:text-8xl"
                    style={{ backgroundColor: ink }}
                  >
                    {data.fullName?.[0] || "A"}
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 px-1 pt-3 pb-1">
                  <span
                    className="truncate text-[10px] uppercase tracking-[0.25em]"
                    style={{ color: ink + "99" }}
                  >
                    {data.location || "Based on Earth"}
                  </span>
                  <div className="flex shrink-0 gap-2.5">
                    {socials.map(({ href, Icon, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className="transition-transform hover:scale-110"
                        style={{ color: ink }}
                      >
                        <Icon size={15} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* marquee strip */}
        <div
          className="overflow-hidden border-y py-3"
          style={{ backgroundColor: accent, borderColor: accent }}
        >
          <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap text-[10px] uppercase tracking-[0.3em] text-white @md:text-[11px] @md:tracking-[0.35em]">
            {[...marquee, ...marquee].map((s, i) => (
              <span key={i} className="flex items-center gap-8">
                {s}
                <span className="h-1 w-1 rounded-full bg-white/60" />
              </span>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-5 py-14 @md:space-y-24 @md:px-8 @md:py-20">
        {/* ===== WORK ===== */}
        {data.projects.length > 0 && (
          <section>
            <SectionTitle
              accent={accent}
              ink={ink}
              kicker="Selected Work"
              label="Things I've made"
            />
            <div className="mt-8 grid gap-6 @md:mt-10 @md:grid-cols-2 @md:gap-8">
              {data.projects.map((p, i) => (
                <article key={p.id} className={`group ${i % 2 === 1 ? "@md:mt-12" : ""}`}>
                  <div
                    className="relative flex h-44 flex-col justify-between overflow-hidden rounded-[2px] p-6 @md:h-52 @md:p-8"
                    style={{
                      background:
                        i % 3 === 0
                          ? `linear-gradient(135deg, ${ink}, ${ink}DD)`
                          : i % 3 === 1
                            ? `linear-gradient(135deg, ${accent}, ${accent}CC)`
                            : "linear-gradient(135deg, #FFFFFF, #F5EDE4)",
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span
                        className="font-serif text-5xl leading-none @md:text-6xl"
                        style={{ color: i % 3 === 2 ? accent : "rgba(255,255,255,0.35)" }}
                      >
                        0{i + 1}
                      </span>
                      {p.link && (
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${p.name}`}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform group-hover:rotate-45"
                          style={{
                            backgroundColor: i % 3 === 2 ? ink : "rgba(255,255,255,0.9)",
                            color: i % 3 === 2 ? "#fff" : ink,
                          }}
                        >
                          <ArrowUpRight size={16} />
                        </a>
                      )}
                    </div>
                    <h3
                      className="font-serif text-2xl leading-tight break-words @md:text-3xl"
                      style={{ color: i % 3 === 2 ? ink : "#fff" }}
                    >
                      {p.name}
                    </h3>
                  </div>

                  <div className="mt-5 px-1">
                    <p className="text-[15px] leading-relaxed" style={{ color: ink + "CC" }}>
                      {p.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.technologies.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border px-2.5 py-1 text-[11px]"
                          style={{ borderColor: ink + "1F", color: ink + "AA" }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ===== JOURNEY ===== */}
        {data.experiences.length > 0 && (
          <section>
            <SectionTitle accent={accent} ink={ink} kicker="Journey" label="Where I've worked" />
            <div className="mt-8 @md:mt-10">
              {data.experiences.map((exp, i) => (
                <div
                  key={exp.id}
                  className="grid gap-4 border-t py-8 @md:grid-cols-[200px_1fr] @md:gap-6"
                  style={{ borderColor: ink + "14" }}
                >
                  <div className="flex items-baseline gap-4 @md:block">
                    <p className="font-serif text-4xl" style={{ color: accent + "77" }}>
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <p
                      className="mt-2 text-[11px] uppercase tracking-[0.25em]"
                      style={{ color: ink + "99" }}
                    >
                      {exp.duration}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-xl leading-tight @md:text-2xl">{exp.role}</h3>
                    <p className="mt-1 text-sm font-medium" style={{ color: accent }}>
                      {exp.company}
                      {exp.location ? ` · ${exp.location}` : ""}
                    </p>
                    <p
                      className="mt-3 text-[15px] leading-relaxed whitespace-pre-line"
                      style={{ color: ink + "CC" }}
                    >
                      {exp.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ===== SKILLS + EDUCATION + CERTS ===== */}
        <section className="grid gap-12 @md:grid-cols-2 @md:gap-14">
          {data.skills.length > 0 && (
            <div>
              <SectionTitle accent={accent} ink={ink} kicker="Toolkit" label="What I work with" />
              <div className="mt-8 space-y-6">
                {data.skills.map((g) => (
                  <div key={g.category}>
                    <p
                      className="text-[11px] font-semibold uppercase tracking-[0.3em]"
                      style={{ color: ink + "88" }}
                    >
                      {g.category}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-white px-3 py-1.5 text-sm shadow-sm"
                          style={{ color: ink, borderLeft: `3px solid ${accent}` }}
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

          <div className="space-y-12">
            {data.education.length > 0 && (
              <div>
                <SectionTitle accent={accent} ink={ink} kicker="Education" label="Studied at" />
                <div className="mt-8 space-y-4">
                  {data.education.map((ed) => (
                    <div
                      key={ed.id}
                      className="rounded-[2px] border-t-2 bg-white p-5"
                      style={{ borderColor: accent }}
                    >
                      <h4 className="font-serif text-xl leading-tight">{ed.degree}</h4>
                      <p className="mt-1 text-sm" style={{ color: accent }}>
                        {ed.institution}
                      </p>
                      <div
                        className="mt-3 flex items-center justify-between gap-2 text-xs"
                        style={{ color: ink + "99" }}
                      >
                        <span>{ed.duration}</span>
                        {ed.gpa && <span className="font-semibold">GPA {ed.gpa}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.certificates.length > 0 && (
              <div>
                <SectionTitle
                  accent={accent}
                  ink={ink}
                  kicker="Credentials"
                  label="Certifications"
                />
                <div className="mt-8 space-y-3">
                  {data.certificates.map((c) => (
                    <div key={c.id} className="flex items-center gap-4 rounded-[2px] bg-white p-4">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white"
                        style={{ backgroundColor: accent }}
                      >
                        <Award size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[15px] font-semibold break-words">{c.title}</p>
                        <p className="mt-0.5 text-xs" style={{ color: ink + "99" }}>
                          {c.issuer} · {c.date}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* ===== FOOTER ===== */}
      <footer className="relative overflow-hidden" style={{ backgroundColor: ink, color: "#fff" }}>
        <div
          aria-hidden
          className="pointer-events-none absolute -top-16 right-0 h-56 w-56 rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: accent }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 text-center @md:px-8 @md:py-20">
          <p className="text-[11px] uppercase tracking-[0.4em]" style={{ color: accent }}>
            Let's build something
          </p>
          <h3 className="mt-4 font-serif text-4xl leading-tight @md:text-5xl">
            Thanks for stopping by.
          </h3>
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="mt-7 inline-flex max-w-full items-center gap-2 break-all rounded-full px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: accent }}
            >
              <Mail size={15} /> {data.email}
            </a>
          )}
          <p className="mt-10 text-xs text-white/50">
            © {new Date().getFullYear()} {data.fullName} · Crafted with {BRAND.name}
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionTitle({ accent, ink, kicker, label }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="h-px w-10" style={{ backgroundColor: accent }} />
        <span
          className="text-[11px] font-medium uppercase tracking-[0.4em]"
          style={{ color: accent }}
        >
          {kicker}
        </span>
      </div>
      <h2
        className="mt-4 font-serif text-3xl leading-tight break-words @md:text-5xl"
        style={{ color: ink }}
      >
        {label}
      </h2>
    </div>
  );
}
