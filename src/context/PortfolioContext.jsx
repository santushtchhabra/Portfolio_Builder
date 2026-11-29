import { createContext, useContext, useState, useEffect } from "react";
import { samplePortfolio, sampleResume } from "../utils/sampleData";
const defaultPortfolio = {
  ...samplePortfolio,
  username: "",
};
const defaultResume = { ...sampleResume };
const PortfolioContext = createContext(void 0);
const PORTFOLIO_KEY = "pf_portfolio_draft";
const RESUME_KEY = "pf_resume_data";
const PortfolioProvider = ({ children }) => {
  const [portfolio, setPortfolioState] = useState(() => {
    try {
      const saved = localStorage.getItem(PORTFOLIO_KEY);
      return saved ? JSON.parse(saved) : defaultPortfolio;
    } catch {
      return defaultPortfolio;
    }
  });
  const [resume, setResumeState] = useState(() => {
    try {
      const saved = localStorage.getItem(RESUME_KEY);
      return saved ? JSON.parse(saved) : defaultResume;
    } catch {
      return defaultResume;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(PORTFOLIO_KEY, JSON.stringify(portfolio));
    } catch {}
  }, [portfolio]);
  useEffect(() => {
    try {
      localStorage.setItem(RESUME_KEY, JSON.stringify(resume));
    } catch {}
  }, [resume]);
  const setPortfolio = (p) => setPortfolioState(p);
  const updatePortfolio = (updates) => setPortfolioState((prev) => ({ ...prev, ...updates }));
  const setResume = (r) => setResumeState(r);
  const updateResume = (updates) => setResumeState((prev) => ({ ...prev, ...updates }));
  const resetPortfolio = () => {
    setPortfolioState(defaultPortfolio);
    setResumeState(defaultResume);
  };
  const syncFromPortfolio = () => {
    setResumeState((prev) => ({
      ...prev,
      fullName: portfolio.fullName,
      title: portfolio.title,
      email: portfolio.email,
      phone: portfolio.phone || prev.phone,
      location: portfolio.location || prev.location,
      summary: portfolio.bio || prev.summary,
      experiences: portfolio.experiences.length ? portfolio.experiences : prev.experiences,
      education: portfolio.education.length ? portfolio.education : prev.education,
      projects: portfolio.projects.length ? portfolio.projects : prev.projects,
      certificates: portfolio.certificates.length ? portfolio.certificates : prev.certificates,
      skills: portfolio.skills.flatMap((s) => s.items),
      github: portfolio.social.github || prev.github,
      linkedin: portfolio.social.linkedin || prev.linkedin,
      website: portfolio.social.website || prev.website,
    }));
  };
  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        setPortfolio,
        updatePortfolio,
        resume,
        setResume,
        updateResume,
        resetPortfolio,
        syncFromPortfolio,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
const usePortfolio = () => {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error("usePortfolio must be inside PortfolioProvider");
  return ctx;
};
export { PortfolioProvider, usePortfolio };
