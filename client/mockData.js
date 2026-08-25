export const developers = [
  {
    id: 1,
    name: "Alishba Amir",
    title: "Senior Full Stack Developer",
    location: "New York, USA",
    experience: "8 years experience",
    rate: 80,
    rating: 4.9,
    reviews: 68,
    skills: ["React", "Node.js", "TypeScript", "AWS", "Docker", "PostgreSQL", "MongoDB", "Tailwind CSS"],
    about: "Full stack developer with 8+ years of experience building scalable web applications. Specialized in React, Node.js, TypeScript, and cloud technologies.",
    strengths: ["Strong problem-solving skills", "Clean and maintainable code", "Agile and team player", "On-time delivery"],
    languages: ["English (Native)", "Spanish (Conversational)"],
    avatar: "AM"
  },

  {
    id: 2,
    name: "Michael Chen",
    title: "Backend Developer",
    location: "Toronto, Canada",
    experience: "6 years experience",
    rate: 75,
    rating: 4.9,
    reviews: 52,
    skills: ["Node.js", "Python", "Docker", "AWS"],
    about: "Backend engineer focused on scalable APIs and cloud infrastructure.",
    strengths: ["System design", "API architecture", "DevOps"],
    languages: ["English", "Mandarin (Native)"],
    avatar: "MC"
  },

];

// Pakistan-based developers working remotely for global clients, billed in USD.
// Powers the rotating floating cards in the hero section.
export const heroTalent = [
  { id: "h1", name: "Ahmad Raza", title: "🇵🇰 Full-Stack Dev", rate: 65, avatar: "AR" },
  { id: "h2", name: "Ayesha Khan", title: "🇵🇰 Flutter Developer", rate: 58, avatar: "AK" },
  { id: "h3", name: "Bilal Ahmed", title: "🇵🇰 DevOps Engineer", rate: 70, avatar: "BA" },
  { id: "h4", name: "Hina Malik", title: "🇵🇰 UI/UX Designer", rate: 52, avatar: "HM" },
  { id: "h5", name: "Usman Tariq", title: "🇵🇰 Node.js Developer", rate: 60, avatar: "UT" },
  { id: "h6", name: "Sana Fatima", title: "🇵🇰 QA Automation", rate: 48, avatar: "SF" },
  { id: "h7", name: "Hamza Sheikh", title: "🇵🇰 React Developer", rate: 62, avatar: "HS" },
  { id: "h8", name: "Zainab Siddiqui", title: "🇵🇰 Data Analyst", rate: 55, avatar: "ZS" }
];

export const jobs = [
  {
    id: 1,
    title: "Senior React Developer",
    company: "TechCorp Inc.",
    location: "New York, USA",
    type: "Full Time",
    rate: "$120 - $150/hr",
    posted: "2 days ago",
    description: "We are looking for a Senior React Developer to join our team and build amazing user experiences.",
    requirements: ["5+ years of experience with React", "Strong knowledge of JavaScript / TypeScript", "Experience with state management (Redux, Zustand)", "Experience with REST APIs and GraphQL", "Bachelor's degree in Computer Science or equivalent"],
    benefits: ["Health, dental and vision insurance", "Flexible working hours", "Remote friendly"]
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "DesignStudio",
    location: "Remote",
    type: "Contract",
    rate: "$60 - $90/hr",
    posted: "1 day ago",
    description: "Join our creative team designing beautiful and intuitive product experiences.",
    requirements: ["3+ years UI/UX experience", "Proficient in Figma", "Strong portfolio"],
    benefits: ["Flexible schedule", "Remote work"]
  },
  {
    id: 3,
    title: "Product Manager",
    company: "InnovateX",
    location: "Austin, USA",
    type: "Full Time",
    rate: "$90 - $130/hr",
    posted: "3 days ago",
    description: "Lead product strategy and roadmap for our flagship SaaS platform.",
    requirements: ["4+ years product management", "Strong analytical skills", "Excellent communication"],
    benefits: ["Equity", "Health insurance", "401k"]
  },
  {
    id: 4,
    title: "Python Developer",
    company: "DataFlow",
    location: "Berlin, Germany",
    type: "Full Time",
    rate: "$70 - $100/hr",
    posted: "5 days ago",
    description: "Build data pipelines and backend services using Python and Django.",
    requirements: ["3+ years Python experience", "Django or Flask", "SQL databases"],
    benefits: ["Relocation support", "Health insurance"]
  }
];

export const categories = [
  { name: "Developers", desc: "Software Engineers and Developers", icon: "💻" },
  { name: "Designers", desc: "UI/UX, Product and Visual Designers", icon: "🎨" },
  { name: "Finance Experts", desc: "Financial Analysts and CFOs", icon: "📊" },
  { name: "Product Managers", desc: "Product Strategy and Management", icon: "📋" },
  { name: "Marketing Experts", desc: "Growth, SEO and Marketing", icon: "📈" },
  { name: "Project Managers", desc: "Agile, Scrum and Project Management", icon: "🗂️" }
];

export const companies = ["airbnb", "Microsoft", "Google", "stripe", "shopify", "IBM"];

export const dashboardStats = {
  applications: 12,
  interviews: 5,
  offers: 3,
  earnings: 12450
};

export const recentApplications = [
  { role: "Senior React Developer", company: "TechCorp Inc.", status: "Under Review", avatar: "SR" },
  { role: "UI/UX Designer", company: "DesignStudio", status: "Interview", avatar: "UI" },
  { role: "Full Stack Developer", company: "WebSolutions", status: "Applied", avatar: "FS" }
];

export const recentMessages = [
  { name: "TechCorp Inc.", message: "We'd like to schedule an interview...", time: "2m ago", avatar: "TC" },
  { name: "DesignStudio", message: "Thanks for your application!", time: "1h ago", avatar: "DS" },
  { name: "InnovateX", message: "We've moved your application forward", time: "3h ago", avatar: "IX" }
];

export const earningsOverview = [4200, 5100, 4800, 6200, 5900, 7100, 6500, 7800, 8200, 9100, 8700, 12450];
