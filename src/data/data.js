import axios from "axios";

// Data API ==>> Backend ;
export const MOCK_JOBS = [
  {
    id: "1",
    title: "Frontend Developer",
    company: "Instabug",
    companyInitials: "IB",
    type: "Remote",
    stack: ["React", "TypeScript", "CSS"],
    salary: "$3,000 – $5,000 / mo",
    location: "Cairo, Egypt",
    isNew: true,
    postedAt: "2 hours ago",
    description:
      "Looking for a passionate Frontend Developer to join our growing team. You'll work on our main product used by thousands of developers worldwide.",
    requirements: [
      "2+ years React experience",
      "TypeScript knowledge",
      "Git proficiency",
    ],
  },
  {
    id: "2",
    title: "React Developer",
    company: "Breadfast",
    companyInitials: "BF",
    type: "Hybrid",
    stack: ["React", "Next.js", "Tailwind"],
    salary: "$2,500 – $4,000 / mo",
    location: "Cairo, Egypt",
    isNew: true,
    postedAt: "5 hours ago",
    description:
      "Join Breadfast's tech team and help us build the future of grocery delivery in Egypt.",
    requirements: ["React & Next.js", "Responsive design", "REST APIs"],
  },
  {
    id: "3",
    title: "Junior Frontend Engineer",
    company: "Vezeeta",
    companyInitials: "VZ",
    type: "On-site",
    stack: ["Vue", "JavaScript", "SCSS"],
    salary: "$1,500 – $2,500 / mo",
    location: "Cairo, Egypt",
    isNew: false,
    postedAt: "1 day ago",
    description:
      "Great opportunity for a junior developer to grow in a fast-paced healthcare startup.",
    requirements: ["Vue.js basics", "HTML/CSS mastery", "Eagerness to learn"],
  },
  {
    id: "4",
    title: "UI Engineer",
    company: "Swvl",
    companyInitials: "SW",
    type: "Remote",
    stack: ["React", "TypeScript", "GraphQL"],
    salary: "$4,000 – $6,000 / mo",
    location: "Dubai / Remote",
    isNew: false,
    postedAt: "2 days ago",
    description:
      "Help build world-class transportation interfaces used by millions across MENA & Africa.",
    requirements: [
      "3+ years React",
      "TypeScript required",
      "GraphQL is a plus",
    ],
  },
  {
    id: "5",
    title: "Next.js Developer",
    company: "Paymob",
    companyInitials: "PM",
    type: "Hybrid",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    salary: "$3,000 – $5,000 / mo",
    location: "Cairo, Egypt",
    isNew: false,
    postedAt: "3 days ago",
    description:
      "Build fast, SEO-friendly payment interfaces that power businesses across Africa.",
    requirements: ["Next.js SSR/SSG", "TypeScript", "Performance optimization"],
  },
  {
    id: "6",
    title: "Vue.js Developer",
    company: "Elmenus",
    companyInitials: "EL",
    type: "On-site",
    stack: ["Vue", "JavaScript", "Vuex"],
    salary: "$2,000 – $3,500 / mo",
    location: "Cairo, Egypt",
    isNew: false,
    postedAt: "4 days ago",
    description:
      "Join the #1 food discovery platform in Egypt and help shape the user experience.",
    requirements: ["Vue.js + Vuex", "REST API integration", "Agile workflow"],
  },
];

export const fetchJobs = () => {
  return new Promise((res) => setTimeout(() => res(MOCK_JOBS), 1500));
};



