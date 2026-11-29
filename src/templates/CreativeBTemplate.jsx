import { Mail, MapPin, Phone, Award, ArrowUpRight, Globe } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "../components/BrandIcons";
import { BRAND } from "../config/brand";

/**
 * CREATIVE B — "Neon Studio"
 * Dark midnight canvas, violet → cyan gradients, glass cards.
 * Bento project grid + glowing career timeline. Visually distinct from Creative A.
 *
 * Responsive via CONTAINER QUERIES (@md / @3xl) so it adapts to every screen
 * size and to the narrow builder preview panel.
 */
export default function CreativeBTemplate({ data }) {
  const accent = data.themeColor || "#8B5CF6";
  const accent2 = "#22D3EE";
  const bg = "#0A0A12";
  const text = "#EDEBFF";
  const muted = "#9C9CB8";

  const initial = data.fullName?.[0] || "A";
  const skillCount = data.skills.reduce((n, g) => n + g.items.length, 0);
  const stats = [
    { k: "Years of work", v: `${data.experiences.length}+` },
    { k: "Projects", v: data.projects.length },
    { k: "Certifications", v: data.certificates.length },
    { k: "Skills", v: skillCount },
  ];
  const socials = [
    { href: data.social.github, Icon: GithubIcon, label: "GitHub" },
    { href: data.social.linkedin, Icon: LinkedinIcon, label: "LinkedIn" },
    { href: data.social.twitter, Icon: TwitterIcon, label: "Twitter" },
    { href: data.social.website, Icon: Globe, label: "Website" },
  ].filter((s) => s.href);

  const gradientText = {
    backgroundImage: `linear-gradient(100deg, #ffffff 5%, ${accent} 55%, ${accent2} 100%)`,
  };

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ backgroundColor: bg, color: text }}>
      {/* ================= HERO ================= */}
      <header className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -left-28 h-80 w-80 rounded-full opacity-40 blur-3xl @md:h-[460px] @md:w-[460px]"
          style={{ backgroundColor: accent }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-24 -right-28 h-72 w-72 rounded-full opacity-25 blur-3xl @md:h-96 @md:w-96"
          style={{ backgroundColor: accent2 }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-5 pt-8 pb-12 @md:px-8 @md:pt-12">
          {/* top bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-xl text-xs font-black text-white shadow-lg"
                style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
              >
                {BRAND.short}
              </span>
              <span className="text-sm font-semibold tracking-wide" style={{ color: muted }}>
                Portfolio
              </span>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to work
            </span>
          </div>

          <div className="mt-12 grid items-center gap-12 @md:mt-16 @md:grid-cols-[1fr_auto] @md:gap-14">
            {/* Text */}
            <div className="min-w-0 text-center @md:text-left">
              <p
                className="text-xs font-semibold uppercase tracking-[0.3em] break-words"
                style={{ color: accent2 }}
              >
                {data.title || "Your Title"}
              </p>
              <h1 className="mt-4 text-[2.75rem] leading-[1.02] font-black tracking-tight break-words @sm:text-6xl @xl:text-7xl">
                <span className="bg-clip-text text-transparent" style={gradientText}>
                  {data.fullName || "Your Name"}
                </span>
              </h1>

              {data.bio && (
                <p
                  className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed @md:mx-0"
                  style={{ color: muted }}
                >
                  {data.bio}
                </p>
              )}

              <div className="mt-7 flex flex-wrap justify-center gap-2 @md:justify-start">
                {data.email && (
                  <a
                    href={`mailto:${data.email}`}
                    className="inline-flex max-w-full items-center gap-2 break-all rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-transform hover:-translate-y-0.5"
                    style={{
                      background: `linear-gradient(135deg, ${accent}, ${accent2})`,
                      boxShadow: `0 14px 30px -12px ${accent}`,
                    }}
                  >
                    <Mail size={15} /> Get in touch
                  </a>
                )}
                {data.location && (
                  <Chip>
                    <MapPin size={13} /> {data.location}
                  </Chip>
                )}
                {data.phone && (
                  <Chip>
                    <Phone size={13} /> {data.phone}
                  </Chip>
                )}
              </div>

              {socials.length > 0 && (
                <div className="mt-5 flex justify-center gap-2 @md:justify-start">
                  {socials.map(({ href, Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-white/30 hover:text-white"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Avatar card */}
            <div className="relative mx-auto w-60 @md:mx-0 @md:w-72">
              <div
                className="rounded-3xl p-[2px] shadow-2xl"
                style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
              >
                <div className="overflow-hidden rounded-[22px] bg-[#0A0A12]">
                  {data.avatar ? (
                    <img
                      src={data.avatar}
                      alt={data.fullName}
                      className="h-72 w-full object-cover @md:h-80"
                    />
                  ) : (
                    <div
                      className="flex h-72 w-full items-center justify-center text-7xl font-black @md:h-80"
                      style={{ background: `linear-gradient(135deg, ${accent}66, ${accent2}33)` }}
                    >
                      {initial}
                    </div>
                  )}
                </div>
              </div>
              <div className="absolute -bottom-5 -left-3 rounded-2xl border border-white/10 bg-[#12121F]/90 px-4 py-3 shadow-2xl backdrop-blur @md:-left-8">
                <p className="text-2xl font-black" style={{ color: accent2 }}>
                  {data.experiences.length}+
                </p>
                <p className="text-[10px] tracking-[0.2em] uppercase" style={{ color: muted }}>
                  Roles
                </p>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 gap-3 @md:mt-24 @md:grid-cols-4 @md:gap-4">
            {stats.map((s) => (
              <div
                key={s.k}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur @md:p-5"
              >
                <p className="text-2xl font-black @md:text-3xl" style={{ color: accent }}>
                  {s.v}
                </p>
                <p className="mt-1 text-[11px] tracking-[0.2em] uppercase" style={{ color: muted }}>
                  {s.k}
                </p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-20 px-5 pb-20 @md:space-y-28 @md:px-8">
        {/* ===== PROJECTS (bento) ===== */}
        {data.projects.length > 0 && (
          <section>
            <Heading kicker="Projects" title="Selected work" accent={accent} />
            <div className="mt-8 grid gap-4 @md:grid-cols-2 @3xl:grid-cols-3">
              {data.projects.map((p, i) => (
                <article
                  key={p.id}
                  className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/25 hover:bg-white/[0.06] ${
                    i === 0 ? "@md:col-span-2" : ""
                  }`}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-0 blur-2xl transition duration-500 group-hover:opacity-50"
                    style={{ backgroundColor: accent }}
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <span
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-black text-white"
                      style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${p.name}`}
                        className="rounded-full border border-white/10 p-2 text-white/70 transition hover:text-white"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                  <h3 className="relative mt-5 text-xl font-bold break-words">{p.name}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed" style={{ color: muted }}>
                    {p.description}
                  </p>
                  <div className="relative mt-5 flex flex-wrap gap-1.5">
                    {p.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded-full px-2.5 py-1 text-[11px] font-medium"
                        style={{ backgroundColor: accent + "26", color: "#DCD4FF" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* ===== EXPERIENCE (timeline) ===== */}
        {data.experiences.length > 0 && (
          <section>
            <Heading kicker="Experience" title="Career timeline" accent={accent} />
            <div
              className="mt-8 space-y-6 border-l-2 pl-6 @md:pl-10"
              style={{ borderColor: accent + "40" }}
            >
              {data.experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 @md:p-6"
                >
                  <span
                    aria-hidden
                    className="absolute top-6 -left-[33px] h-4 w-4 rounded-full ring-4 ring-[#0A0A12] @md:-left-[49px]"
                    style={{ backgroundColor: accent, boxShadow: `0 0 18px ${accent}` }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold break-words">{exp.role}</h3>
                    <span
                      className="rounded-full px-3 py-1 text-[11px] font-semibold"
                      style={{ backgroundColor: accent2 + "1A", color: accent2 }}
                    >
                      {exp.duration}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium" style={{ color: accent }}>
                    {exp.company}
                    {exp.location ? ` · ${exp.location}` : ""}
                  </p>
                  <p
                    className="mt-3 text-sm leading-relaxed whitespace-pre-line"
                    style={{ color: muted }}
                  >
                    {exp.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ===== SKILLS + EDUCATION + CERTS ===== */}
        <section className="grid gap-10 @md:grid-cols-2 @md:gap-12">
          {data.skills.length > 0 && (
            <div>
              <Heading kicker="Stack" title="Skills & tools" accent={accent} />
              <div className="mt-6 space-y-5">
                {data.skills.map((g) => (
                  <div key={g.category}>
                    <p
                      className="mb-2.5 text-[11px] tracking-[0.25em] uppercase"
                      style={{ color: muted }}
                    >
                      {g.category}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {g.items.map((s) => (
                        <span
                          key={s}
                          className="rounded-lg border px-3 py-1.5 text-sm"
                          style={{ borderColor: accent + "55", backgroundColor: accent + "14" }}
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

          <div className="space-y-10">
            {data.education.length > 0 && (
              <div>
                <Heading kicker="Education" title="Academic background" accent={accent} />
                <div className="mt-6 space-y-3">
                  {data.education.map((ed) => (
                    <div
                      key={ed.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                    >
                      <h4 className="font-bold break-words">{ed.degree}</h4>
                      <p className="mt-1 text-sm" style={{ color: accent2 }}>
                        {ed.institution}
                      </p>
                      <div
                        className="mt-3 flex items-center justify-between gap-2 text-xs"
                        style={{ color: muted }}
                      >
                        <span>{ed.duration}</span>
                        {ed.gpa && (
                          <span className="font-semibold text-white/80">GPA {ed.gpa}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data.certificates.length > 0 && (
              <div>
                <Heading kicker="Credentials" title="Certifications" accent={accent} />
                <div className="mt-6 space-y-3">
                  {data.certificates.map((c) => (
                    <div
                      key={c.id}
                      className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                    >
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                        style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
                      >
                        <Award size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="font-semibold break-words">{c.title}</p>
                        <p className="mt-0.5 text-xs" style={{ color: muted }}>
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
      <footer className="relative overflow-hidden border-t border-white/10">
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: accent }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-16 text-center @md:px-8 @md:py-20">
          <p className="text-xs tracking-[0.3em] uppercase" style={{ color: accent2 }}>
            Let's connect
          </p>
          <h3 className="mt-3 text-3xl font-black tracking-tight @md:text-5xl">
            Let's build something{" "}
            <span style={gradientText} className="bg-clip-text text-transparent">
              great.
            </span>
          </h3>
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="mt-8 inline-flex max-w-full items-center gap-2 break-all rounded-full px-6 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              style={{ background: `linear-gradient(135deg, ${accent}, ${accent2})` }}
            >
              <Mail size={15} /> {data.email}
            </a>
          )}
          <p className="mt-10 text-xs" style={{ color: muted }}>
            © {new Date().getFullYear()} {data.fullName} · Built with {BRAND.name}
          </p>
        </div>
      </footer>
    </div>
  );
}

function Heading({ kicker, title, accent }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.3em] uppercase" style={{ color: accent }}>
        {kicker}
      </p>
      <h2 className="mt-2 text-3xl font-black tracking-tight break-words @md:text-4xl">{title}</h2>
    </div>
  );
}

function Chip({ children }) {
  return (
    <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/80 break-words">
      {children}
    </span>
  );
}
