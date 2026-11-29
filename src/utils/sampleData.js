const samplePortfolio = {
  templateId: "minimal",
  fullName: "Alex Morgan",
  title: "Senior Product Designer",
  email: "alex.morgan@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  bio: "Passionate product designer with 7+ years of experience crafting human-centered digital experiences for top tech companies. I specialize in turning complex problems into elegant, intuitive solutions that delight users and drive business results.",
  avatar:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
  experiences: [
    {
      id: "e1",
      company: "Google",
      role: "Senior Product Designer",
      duration: "2021 - Present",
      location: "Mountain View, CA",
      description:
        "Lead designer for Google Workspace collaboration tools. Drove the redesign of shared spaces used by 2B+ users. Increased engagement by 34%.",
    },
    {
      id: "e2",
      company: "Airbnb",
      role: "Product Designer",
      duration: "2018 - 2021",
      location: "San Francisco, CA",
      description:
        "Designed core host tools and booking flows. Shipped the instant book feature that drove a 22% increase in conversions.",
    },
    {
      id: "e3",
      company: "IDEO",
      role: "Design Fellow",
      duration: "2016 - 2018",
      location: "Palo Alto, CA",
      description:
        "Worked across consulting engagements in fintech, healthcare, and retail. Led human-centered research sprints.",
    },
  ],
  education: [
    {
      id: "ed1",
      institution: "Stanford University",
      degree: "M.S. in Product Design",
      duration: "2014 - 2016",
      gpa: "3.9",
    },
    {
      id: "ed2",
      institution: "Rhode Island School of Design",
      degree: "B.F.A. in Graphic Design",
      duration: "2010 - 2014",
      gpa: "3.8",
    },
  ],
  projects: [
    {
      id: "p1",
      name: "Nimbus Weather Redesign",
      description:
        "A radical reimagining of the weather app focused on emotional clarity and glanceable information architecture.",
      technologies: ["Figma", "Swift", "Prototyping"],
      link: "https://example.com/nimbus",
    },
    {
      id: "p2",
      name: "Ledger Finance",
      description:
        "Personal finance dashboard for freelancers that makes taxes, invoices, and spending tracking effortless.",
      technologies: ["React", "Node.js", "Stripe"],
      link: "https://example.com/ledger",
    },
    {
      id: "p3",
      name: "Atlas Travel",
      description:
        "AI-powered trip planner that builds personalized itineraries based on your interests, budget, and schedule.",
      technologies: ["React Native", "OpenAI", "Mapbox"],
    },
  ],
  certificates: [
    {
      id: "c1",
      title: "Google UX Design Certificate",
      issuer: "Google / Coursera",
      date: "2020",
    },
    {
      id: "c2",
      title: "Certified Usability Analyst",
      issuer: "HFI",
      date: "2019",
    },
  ],
  skills: [
    { category: "Design", items: ["Figma", "Sketch", "Adobe XD", "Prototyping", "Wireframing"] },
    {
      category: "Research",
      items: ["User Interviews", "Usability Testing", "A/B Testing", "Surveys"],
    },
    { category: "Frontend", items: ["HTML", "CSS", "React Basics", "Tailwind"] },
  ],
  social: {
    github: "https://github.com/example",
    linkedin: "https://linkedin.com/in/example",
    twitter: "https://twitter.com/example",
    website: "https://alexmorgan.design",
  },
  // No themeColor set on purpose: each template falls back to its own
  // signature palette (Minimal → terracotta, Professional → gold,
  // Creative → coral). Users can override it in the Builder.
};
const sampleResume = {
  fullName: "Alex Morgan",
  title: "Senior Product Designer",
  email: "alex.morgan@example.com",
  phone: "+1 (555) 123-4567",
  location: "San Francisco, CA",
  website: "https://alexmorgan.design",
  linkedin: "linkedin.com/in/alexmorgan",
  github: "github.com/alexmorgan",
  summary:
    "Senior Product Designer with 7+ years of experience designing user-centric digital products for companies including Google and Airbnb. Proven track record of shipping designs used by billions of users, driving measurable business impact through rigorous research, iteration, and cross-functional collaboration.",
  experiences: [
    {
      id: "r1",
      company: "Google",
      role: "Senior Product Designer",
      duration: "2021 - Present",
      description:
        "\u2022 Lead designer for Google Workspace collaboration tools serving 2B+ users\n\u2022 Redesigned core sharing experience, increasing daily active usage by 34%\n\u2022 Led team of 4 designers across 3 product areas; mentored junior designers\n\u2022 Partnered with PM and Eng to ship 12 major features in 18 months",
    },
    {
      id: "r2",
      company: "Airbnb",
      role: "Product Designer",
      duration: "2018 - 2021",
      description:
        "\u2022 Designed end-to-end host tools and booking flows\n\u2022 Shipped Instant Book feature driving 22% conversion lift\n\u2022 Conducted 60+ user research sessions across 4 countries",
    },
  ],
  education: [
    {
      id: "re1",
      institution: "Stanford University",
      degree: "M.S. Product Design",
      duration: "2014 - 2016",
      gpa: "3.9/4.0",
    },
    {
      id: "re2",
      institution: "RISD",
      degree: "B.F.A. Graphic Design",
      duration: "2010 - 2014",
      gpa: "3.8/4.0",
    },
  ],
  projects: [
    {
      id: "rp1",
      name: "Ledger Finance",
      description:
        "Open-source personal finance app with 12k GitHub stars. Built with React and Node.js.",
      technologies: ["React", "Node.js", "TypeScript"],
      link: "github.com/alexmorgan/ledger",
    },
  ],
  certificates: [
    {
      id: "rc1",
      title: "Google UX Design Certificate",
      issuer: "Google",
      date: "2020",
    },
  ],
  skills: [
    "Figma",
    "Sketch",
    "Prototyping",
    "User Research",
    "Usability Testing",
    "Design Systems",
    "HTML/CSS",
    "JavaScript",
    "React",
    "Wireframing",
    "Information Architecture",
  ],
  includePortfolioLink: false,
};
export { samplePortfolio, sampleResume };
