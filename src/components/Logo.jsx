import { Link } from "react-router-dom";
import { BRAND } from "../config/brand";

/**
 * Brand logo: "ST" monogram + wordmark.
 * size: "sm" | "md" | "lg"
 * showText: hide wordmark when only the monogram is needed (e.g. auth cards)
 * linkTo: where the logo links to (null = not a link)
 */
export default function Logo({ size = "md", showText = true, linkTo = "/", className = "" }) {
  const box = {
    sm: "h-8 w-8 text-xs rounded-lg",
    md: "h-10 w-10 text-sm rounded-xl",
    lg: "h-14 w-14 text-xl rounded-2xl",
  }[size];

  const wordSize = { sm: "text-base", md: "text-xl", lg: "text-3xl" }[size];

  const content = (
    <span className={`inline-flex items-center gap-2.5 group ${className}`}>
      <span
        className={`${box} relative flex items-center justify-center font-black tracking-tighter text-white bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 shadow-lg shadow-cyan-500/30 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105`}
      >
        <span className="relative z-10">{BRAND.short}</span>
        <span className="absolute inset-0 rounded-[inherit] ring-1 ring-white/30" />
      </span>
      {showText && (
        <span className={`${wordSize} font-bold tracking-tight text-white`}>
          {BRAND.name.slice(0, 2)}
          <span className="text-cyan-400">{BRAND.name.slice(2)}</span>
        </span>
      )}
    </span>
  );

  return linkTo ? <Link to={linkTo}>{content}</Link> : content;
}
