export const PROFILE = {
  name: "Palash Sadhwani",
  role: "Software Developer | AI & Systems Enthusiast",
  tagline:
    "I build real-time systems, AI-driven tools, and automation software that solve real-world problems.",
  about:
    "Computer Science undergraduate with a strong foundation in Data Structures, System Design, and Machine Learning. I build real-time applications, automation tools, and explainable AI systems with a focus on performance and scalability. Passionate about creating impactful products that combine engineering with intelligent systems.",
  location: "Nagpur, India",
  email: "sadhwanipalash05@gmail.com",
  resumeHref: "/Palash_Sadhwani_Resume.pdf",
  socials: [
    { label: "LinkedIn", href: "https://linkedin.com/in/palash-sadhwani" },
    { label: "GitHub", href: "https://github.com/palash-sadhwani" },
    { label: "LeetCode", href: "https://leetcode.com/u/Palash_Sadhwani_05" },
    { label: "Codolio", href: "https://codolio.com/profile/palash-sadhwani" },
  ],
};

export const NAV_ITEMS = [
  { label: "Lab", href: "#lab" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: "#resume" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

export const PROJECTS = [
  {
    title: "X-NIDS – Explainable Intrusion Detection System",
    description:
      "Problem: opaque intrusion alerts. Solution: trained an XGBoost IDS on CICIDS2017 with SHAP explainability. Impact: high detection accuracy with a real-time risk dashboard.",
    tags: ["Python", "XGBoost", "Scikit-learn", "SHAP", "Streamlit"],
    impact: "High detection accuracy with explainability and real-time risk dashboard",
    github: "YOUR_GITHUB_LINK_HERE",
    live: "",
  },
  {
    title: "Real-Time Messaging Android Application",
    description:
      "Problem: unreliable chat sync. Solution: built a WhatsApp-style app on Firebase with auth + read receipts. Impact: seamless multi-user messaging with reliable real-time synchronization.",
    tags: ["Java", "XML", "Firebase", "Firestore"],
    impact: "Reliable real-time communication tested with multiple users",
    github: "YOUR_GITHUB_LINK_HERE",
    live: "NA",
  },
  {
    title: "Lead Automation Software",
    description:
      "Problem: repetitive lead workflows. Solution: automated multi-step browser flows with Playwright, persistent sessions, and SQLite storage. Impact: faster execution and improved operator efficiency.",
    tags: ["JavaScript", "Playwright", "SQLite"],
    impact: "Automated multi-step workflows and improved efficiency",
    github: "YOUR_GITHUB_LINK_HERE",
    live: "In development",
  },
  {
    title: "Work-Hours vs Productivity Analysis",
    description:
      "Problem: unclear productivity drivers at scale. Solution: analyzed 35+ countries in Power BI with correlation trends. Impact: surfaced strong negative correlations (down to -0.89).",
    tags: ["Power BI", "Excel", "Python"],
    impact: "Identified strong negative correlations (up to -0.89)",
    github: "YOUR_GITHUB_LINK_HERE",
    live: "",
  },
  {
    title: "Secretly – Image Encryption Application",
    description:
      "Problem: protect images without losing reversibility. Solution: built a reversible image encryption/decryption pipeline on Android. Impact: 100% accurate round-trip transformation.",
    tags: ["Java", "Android Studio"],
    impact: "100% accurate encryption-decryption",
    github: "YOUR_GITHUB_LINK_HERE",
    live: "NA",
  },
  {
    title: "Advanced Text Editor",
    description:
      "Problem: UI lag in feature-rich editors. Solution: shipped a multi-tab editor with TTS + dictionary using multithreading. Impact: smoother UX and improved responsiveness under load.",
    tags: ["Python", "Tkinter"],
    impact: "Improved UI responsiveness",
    github: "YOUR_GITHUB_LINK_HERE",
    live: "NA",
  },
  {
    title: "Data Processing Pipeline",
    description:
      "Problem: slow, messy global data processing. Solution: built a scalable scrape→clean→process pipeline for 233 countries. Impact: improved processing efficiency with structured outputs.",
    tags: ["Python", "Pandas"],
    impact: "Improved processing efficiency",
    github: "YOUR_GITHUB_LINK_HERE",
    live: "NA",
  },
];

export const TOP_PROJECTS = [
  "X-NIDS – Explainable Intrusion Detection System",
  "Lead Automation Software",
  "Real-Time Messaging Android Application",
];

export const WHY_HIRE_ME = [
  "Strong foundation in Data Structures and System Design",
  "Experience building real-time and scalable systems",
  "Hands-on with AI/ML and data-driven applications",
  "Focus on performance, clean architecture, and usability",
];

export const PROOF = {
  dsaSolved: null,
  githubStreak: null,
};

export const SKILLS = {
  languages: ["C++", "Java", "Python", "C"],
  frameworks: ["Scikit-learn", "XGBoost", "Pandas", "Firebase"],
  tools: ["Git", "GitHub", "VS Code", "Android Studio", "Selenium", "Power BI"],
};

export const TIMELINE = [
  {
    year: "2022",
    title: "Foundations",
    points: [
      "Started programming with C and C++",
      "Learned Object-Oriented Programming and Data Structures",
      "Built foundational mini projects",
    ],
  },
  {
    year: "2023",
    title: "Core CS + problem solving",
    points: [
      "Learned Java, Python, and DBMS",
      "Built multiple mini projects across languages",
      "Strengthened problem-solving and core CS concepts",
    ],
  },
  {
    year: "2024",
    title: "Real-time apps",
    points: [
      "Started Android app development",
      "Learned Operating Systems and Computer Networks",
      "Built real-time messaging application",
      "Built Secretly image encryption application",
    ],
  },
  {
    year: "2025",
    title: "ML + analytics",
    points: [
      "Built Machine Learning projects (XGBoost, Scikit-learn)",
      "Worked on Power BI and data visualization",
      "Developed analytics dashboards and AI-based systems",
    ],
  },
];

