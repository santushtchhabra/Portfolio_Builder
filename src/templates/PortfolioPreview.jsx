import MinimalTemplate from "./MinimalTemplate";
import ProfessionalTemplate from "./ProfessionalTemplate";
import CreativeATemplate from "./CreativeATemplate";
import CreativeBTemplate from "./CreativeBTemplate";

/** All template ids, in display order. */
export const TEMPLATE_IDS = ["minimal", "professional", "creative-a", "creative-b"];

const TEMPLATE_MAP = {
  minimal: MinimalTemplate,
  professional: ProfessionalTemplate,
  "creative-a": CreativeATemplate,
  "creative-b": CreativeBTemplate,
};

/**
 * Renders a portfolio with the chosen template.
 * The wrapper is a CSS container (`@container`), so every template's
 * `@md:` / `@3xl:` classes respond to the width of the space it is shown in —
 * full screen, a phone, or the narrow builder preview panel.
 */
export default function PortfolioPreview({ data, templateId }) {
  const raw = templateId || data.templateId || "minimal";
  // Backward compatibility: older saved drafts used "creative" (now Creative A)
  const id = raw === "creative" ? "creative-a" : raw;
  const Template = TEMPLATE_MAP[id] || MinimalTemplate;

  return (
    <div className="@container w-full max-h-screen">
      <Template data={{ ...data, templateId: id }} />
    </div>
  );
}
