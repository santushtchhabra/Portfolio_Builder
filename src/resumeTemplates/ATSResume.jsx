import { Mail, Phone, MapPin, Globe, Award, ExternalLink } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../components/BrandIcons";
import { forwardRef } from "react";
const ATSResume = forwardRef(function ATSResume2({ data }, ref) {
  return (
    <div
      ref={ref}
      className="print-area bg-white text-black font-sans text-[11pt] leading-relaxed p-10 max-w-[8.5in] mx-auto shadow-sm"
      style={{ minHeight: "11in" }}
    >
      {/* ATS: use standard section headings, avoid columns for critical content */}
      <header className="text-center border-b-2 border-black pb-4 mb-5">
        <h1 className="text-3xl font-bold tracking-tight text-black uppercase">
          {data.fullName || "Your Name"}
        </h1>
        <p className="text-base mt-1 font-medium text-slate-700">
          {data.title || "Your Title"}
        </p>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-3 text-[10pt] text-slate-700">
          {data.email && (
            <span className="flex items-center gap-1">
              <Mail size={12} /> {data.email}
            </span>
          )}
          {data.phone && (
            <span className="flex items-center gap-1">
              <Phone size={12} /> {data.phone}
            </span>
          )}
          {data.location && (
            <span className="flex items-center gap-1">
              <MapPin size={12} /> {data.location}
            </span>
          )}
          {data.linkedin && (
            <span className="flex items-center gap-1">
              <LinkedinIcon size={12} /> {data.linkedin}
            </span>
          )}
          {data.github && (
            <span className="flex items-center gap-1">
              <GithubIcon size={12} /> {data.github}
            </span>
          )}
          {data.website && (
            <span className="flex items-center gap-1">
              <Globe size={12} /> {data.website}
            </span>
          )}
        </div>
      </header>

      {data.includePortfolioLink && data.portfolioUrl && (
        <div className="mb-4 text-center">
          <p className="text-[10pt] text-slate-700">
            <strong>Portfolio:</strong>{" "}
            <a href={data.portfolioUrl} className="text-blue-700 underline">
              {data.portfolioUrl}
            </a>
          </p>
        </div>
      )}

      {data.summary && (
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-400 pb-1 mb-2">
            Professional Summary
          </h2>
          <p className="text-[10.5pt] text-slate-800 leading-snug whitespace-pre-line">
            {data.summary}
          </p>
        </section>
      )}

      {data.experiences.length > 0 && (
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-400 pb-1 mb-2">
            Professional Experience
          </h2>
          <div className="space-y-3">
            {data.experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline flex-wrap">
                  <div>
                    <h3 className="font-bold text-[11pt]">{exp.role}</h3>
                    <p className="text-[10.5pt] italic text-slate-700">
                      {exp.company}
                      {exp.location ? ` \u2014 ${exp.location}` : ""}
                    </p>
                  </div>
                  <span className="text-[10pt] text-slate-600 font-medium">
                    {exp.duration}
                  </span>
                </div>
                <p className="text-[10.5pt] mt-1 text-slate-800 whitespace-pre-line leading-snug">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.projects.length > 0 && (
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-400 pb-1 mb-2">
            Projects
          </h2>
          <div className="space-y-3">
            {data.projects.map((p) => (
              <div key={p.id}>
                <div className="flex justify-between items-baseline flex-wrap gap-2">
                  <h3 className="font-bold text-[11pt]">
                    {p.name}
                    {p.link && (
                      <span className="font-normal text-slate-600 ml-1">
                        <ExternalLink size={10} className="inline" /> {p.link}
                      </span>
                    )}
                  </h3>
                </div>
                <p className="text-[10.5pt] text-slate-800 leading-snug">
                  {p.description}
                </p>
                {p.technologies?.length > 0 && (
                  <p className="text-[10pt] text-slate-600 mt-0.5">
                    <strong>Tech:</strong> {p.technologies.join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {data.education.length > 0 && (
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-400 pb-1 mb-2">
            Education
          </h2>
          <div className="space-y-2">
            {data.education.map((ed) => (
              <div
                key={ed.id}
                className="flex justify-between items-baseline flex-wrap"
              >
                <div>
                  <h3 className="font-bold text-[11pt]">{ed.degree}</h3>
                  <p className="text-[10.5pt] italic text-slate-700">
                    {ed.institution}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10pt] text-slate-600 font-medium block">
                    {ed.duration}
                  </span>
                  {ed.gpa && (
                    <span className="text-[10pt] text-slate-600">
                      GPA: {ed.gpa}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.skills.length > 0 && (
        <section className="mb-5">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-400 pb-1 mb-2">
            Technical Skills
          </h2>
          <p className="text-[10.5pt] text-slate-800">
            {data.skills.join(" \u2022 ")}
          </p>
        </section>
      )}

      {data.certificates.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest border-b border-slate-400 pb-1 mb-2">
            Certifications
          </h2>
          <ul className="space-y-1">
            {data.certificates.map((c) => (
              <li key={c.id} className="text-[10.5pt] flex items-start gap-1.5">
                <Award size={11} className="mt-0.5 flex-shrink-0" />
                <span>
                  <strong>{c.title}</strong> — {c.issuer} ({c.date})
                  {c.link && (
                    <>
                      {" "}
                      <a href={c.link} className="text-blue-700 underline">
                        Verify
                      </a>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
});
var ATSResume_default = ATSResume;
export { ATSResume_default as default };
