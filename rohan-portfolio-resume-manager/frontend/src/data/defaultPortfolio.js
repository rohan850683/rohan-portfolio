import { profile } from "./profile";
import { skillCategories } from "./skills";
import { featuredProject, otherProjects } from "./projects";
import { certifications } from "./certifications";
import { journey } from "./journey";
import { services } from "./services";

export const defaultPortfolio = {
  profile: { ...profile, image: "" },
  about: [
    "I'm a BCA student at DAV Centenary College (affiliated with MDU) and an aspiring software developer with a focus on full-stack web development. My interests span the MERN stack, Python and cybersecurity — I like understanding not just how to build applications, but how to build them safely.",
    "I enjoy working on real-world projects that force me to think through authentication, payments, file uploads and deployment — not just UI. Recent examples include a grocery delivery platform with Razorpay payments and an admin dashboard, and several React applications built to sharpen my frontend craft.",
    "Outside of coursework, I'm continually learning: I've completed cybersecurity certifications covering networking fundamentals, Linux basics and web security, and I'm always looking for the next problem worth solving.",
  ],
  skillCategories,
  projects: { featured: { ...featuredProject, image: "" }, others: otherProjects },
  educationEntries: [
    { degree: "Bachelor of Computer Applications", institution: "DAV Centenary College, MDU", period: "Expected graduation: 2027" },
    { degree: "Class XII — Commerce with Mathematics", institution: "Score: 70%", period: "" },
  ],
  certifications,
  journey,
  services,
  animations: {
    enabled: true,
    revealStyle: "fade-up",
    speed: "normal",
    intensity: "balanced",
    staggerChildren: true,
    cardHover: true,
    ambientMotion: true,
    customCursor: true,
    pageLoader: true,
    respectReducedMotion: true,
  },
};
