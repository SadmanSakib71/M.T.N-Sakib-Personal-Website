import uappChat from "./public/chat-uapp.png";
import uappPortal from "./public/Uapp-portal.png";
import uappWebsite from "./public/uapp-website.png";
import { Experience, Project, Skill } from "./types";

export const PERSONAL_INFO = {
  name: "M.T.N Sakib",
  title: "Software Engineer",
  email: "sadmansakib670@gmail.com",
  location: "Dhaka, Bangladesh",
  bio: "I'm a passionate software engineer specializing in building high-performance web applications and AI-integrated systems. With over 4 years of experience, I bridge the gap between complex backend architectures and intuitive frontend experiences.",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
  },
};

export const SKILLS: Skill[] = [
  { name: "React", icon: "⚛️", category: "Frontend" },
  { name: "Next.js", icon: "▲", category: "Frontend" },
  { name: "TypeScript", icon: "📘", category: "Frontend" },
  { name: "Tailwind CSS", icon: "🌬️", category: "Frontend" },
  { name: "Node.js", icon: "🟢", category: "Backend" },
  { name: "Javascript", icon: "🟨", category: "Backend" },
  { name: "Bootstrap", icon: "🅱️", category: "Frontend" },
  { name: "Docker", icon: "🐳", category: "Cloud" },
  { name: "Git/GitHub", icon: "🐙", category: "Tools" },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "University College Application Portal",
    description:
      "Developed and maintained a global student recruitment platform with role-based access,enabling students and employees to manage profiles, applications, and workflows securely.",
    tags: ["React", "JavaScript"],
    link: "http://portal-test.uapp.uk/",
    image: uappPortal,
  },
  {
    id: "2",
    title: "Student Recruitment Made Simple(website)",
    description:
      "A dynamic, data-driven website and dashboards, displaying services, courses, universities, application status, analytics, quizzes, and video streaming features.",
    tags: ["Next.js"],
    link: "http://test.uapp.uk/",

    image: uappWebsite,
  },
  {
    id: "3",
    title: "Chat Uapp",
    description:
      "AI-powered chatbot functionality to deliver real-time information on universities, campuses, and courses, improving student engagement and support.",
    tags: ["Next.js", "Postgres db"],
    link: "https://chatuapp.ai/",
    image: uappChat,
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: "e1",
    role: "Senior Frontend Developer",
    company: "BlueBay It Solutions",
    period: "2023 - Present",
    description: [
      "Led a team of 4 developers in architecting a React platform that scaled to 100+ monthly active users.",
      "Optimized database queries reducing latency by 45%.",
      "Implemented CI/CD pipelines using GitHub Actions, reducing deployment time by 60%.",
    ],
  },
  // {
  //   id: "e2",
  //   role: "Full Stack Engineer",
  //   company: "CloudBridge",
  //   period: "2020 - 2022",
  //   description: [
  //     "Developed and maintained 15+ microservices for a fintech application.",
  //     "Collaborated with designers to build a reusable UI component library used across multiple departments.",
  //     "Integrated third-party payment gateways and identity verification systems.",
  //   ],
  // },
];
