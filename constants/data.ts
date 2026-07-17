import type {
  NavLink,
  SkillCategory,
  Project,
  Certificate,
  Education,
  Stat,
} from "@/types";

export const siteConfig = {
  name: "Vivek Vardhan",
  title: "P. Vivek Vardhan — Software Engineer",
  description:
    "Computer Science undergraduate with strong skills in Java, SQL, Python, Full-Stack Development, and AI. Building impactful software solutions.",
  url: "https://vivekvardhan.dev",
  email: "vivekvardhan310@gmail.com",
  phone: "+91 7569828918",
  location: "Hyderabad, India",
  social: {
    github: "https://github.com/Vivek-Vardhan-310",
    linkedin: "https://linkedin.com/in/vivek-vardhan-padala-47bb0b28a",
    leetcode: "https://leetcode.com/u/Vivek_vardhan_310",
  },
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const heroRoles: string[] = [
  "Software Engineer",
  "Full Stack Developer",
  "AI Enthusiast",
  "Problem Solver",
];

export const stats: Stat[] = [
  { label: "Projects Completed", value: "4", suffix: "+" },
  { label: "Technologies", value: "15", suffix: "+" },
  { label: "CGPA", value: "84.3", suffix: "%" },
  { label: "Years Coding", value: "3", suffix: "+" },
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: "Code2",
    skills: [
      { name: "Java", icon: "java", level: 90 },
      { name: "Python", icon: "python", level: 85 },
      { name: "JavaScript", icon: "javascript", level: 80 },
      { name: "SQL", icon: "sql", level: 85 },
      { name: "C", icon: "c", level: 75 },
    ],
  },
  {
    title: "Frontend",
    icon: "Layout",
    skills: [
      { name: "React.js", icon: "react", level: 85 },
      { name: "HTML", icon: "html", level: 90 },
      { name: "CSS", icon: "css", level: 85 },
      { name: "Tailwind CSS", icon: "tailwind", level: 80 },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    skills: [
      { name: "Node.js", icon: "nodejs", level: 80 },
      { name: "Express.js", icon: "express", level: 78 },
      { name: "REST APIs", icon: "api", level: 82 },
    ],
  },
  {
    title: "Database",
    icon: "Database",
    skills: [
      { name: "MySQL", icon: "mysql", level: 85 },
      { name: "Supabase", icon: "supabase", level: 75 },
    ],
  },
  {
    title: "AI / ML",
    icon: "Brain",
    skills: [
      { name: "Machine Learning", icon: "ml", level: 70 },
      { name: "NLP", icon: "nlp", level: 65 },
      { name: "Scikit-Learn", icon: "sklearn", level: 70 },
    ],
  },
  {
    title: "Tools",
    icon: "Wrench",
    skills: [
      { name: "Git", icon: "git", level: 85 },
      { name: "GitHub", icon: "github", level: 90 },
      { name: "Vercel", icon: "vercel", level: 80 },
      { name: "Google Colab", icon: "colab", level: 75 },
    ],
  },
];

export const projects: Project[] = [
  {
    id: "ai-ticket",
    title: "AI-Based Ticket Classification System",
    description:
      "An intelligent support ticket classification system that automates categorization and prioritization of support requests using Machine Learning and Natural Language Processing. Trained and evaluated predictive models on a Kaggle dataset, enabling efficient ticket routing and reducing manual effort while improving response prioritization and operational efficiency.",
    image: "/projects/ai-ticket.png",
    tech: ["Python", "Machine Learning", "NLP", "Scikit-Learn", "Google Colab", "FastAPI"],
    features: [
      "Automated priority prediction for incoming tickets",
      "Intelligent department routing based on content analysis",
      "Advanced text preprocessing and feature extraction",
      "Model training with evaluation metrics",
      "FastAPI backend for real-time inference",
    ],
    github: "https://github.com/Vivek-Vardhan-310",
  },
  {
    id: "incamp",
    title: "InCamp Club Platform",
    description:
      "A scalable club management platform designed to streamline event organization, announcements, and student participation within college communities. Features dynamic content delivery, real-time authentication, and seamless user interactions with continuous feature enhancements and performance improvements.",
    image: "/projects/incamp.png",
    tech: ["React", "Supabase", "Vercel", "Authentication", "Real-time Data"],
    features: [
      "Real-time event management and announcements",
      "Secure authentication and user management",
      "Dynamic content delivery system",
      "Responsive design for all devices",
      "Deployed on Vercel with CI/CD",
    ],
    github: "https://github.com/Vivek-Vardhan-310",
    liveDemo: "https://in-camp.vercel.app",
  },
  {
    id: "hotel",
    title: "Hotel Management System",
    description:
      "A comprehensive GUI-based Hotel Management System built with Java and JDBC to streamline hotel operations. Features include room booking, customer management, authentication, check-in/check-out workflows, and automated billing with persistent MySQL data storage.",
    image: "/projects/hotel.png",
    tech: ["Java", "JDBC", "MySQL", "Swing", "OOP"],
    features: [
      "Complete room booking and availability tracking",
      "Customer management with authentication",
      "Automated check-in/check-out workflows",
      "Billing and invoice generation",
      "Persistent MySQL database integration",
    ],
    github: "https://github.com/Vivek-Vardhan-310",
  },
  {
    id: "parita",
    title: "Parita College Admission Guidance",
    description:
      "A comprehensive college admission guidance platform that helps students navigate the admission process. Features a college predictor tool, PDF report generation, and personalized admission guidance based on student profiles and academic scores.",
    image: "/projects/parita.png",
    tech: ["React", "Node.js", "Database", "PDF Generation"],
    features: [
      "College predictor based on academic scores",
      "Automated PDF report generation",
      "Personalized admission guidance",
      "Comprehensive database of institutions",
      "User-friendly interface for students",
    ],
    github: "https://github.com/Vivek-Vardhan-310",
  },
];

export const certificates: Certificate[] = [
  {
    title: "Java Fundamentals",
    issuer: "Oracle Academy",
    issuerLogo: "oracle",
    image: "/certificates/java.png",
    status: "Completed",
  },
  {
    title: "Database Design",
    issuer: "Oracle Academy",
    issuerLogo: "oracle",
    image: "/certificates/database.png",
    status: "Completed",
  },
  {
    title: "Database Programming with SQL",
    issuer: "Oracle Academy",
    issuerLogo: "oracle",
    image: "/certificates/sql.png",
    status: "Completed",
  },
  {
    title: "C Programming",
    issuer: "Cisco Networking Academy",
    issuerLogo: "cisco",
    image: "/certificates/cisco.png",
    status: "Completed",
  },
];

export const education: Education[] = [
  {
    degree: "B.Tech",
    field: "Computer Science Engineering",
    institution: "Geethanjali College of Engineering and Technology",
    score: "84.3%",
    scoreLabel: "CGPA",
    year: "2023 – 2027",
    description:
      "Pursuing Computer Science with focus on Application Development, AI, and Full-Stack Engineering.",
  },
  {
    degree: "Intermediate",
    field: "MPC (Mathematics, Physics, Chemistry)",
    institution: "Sri Chaitanya Junior College",
    score: "97.4%",
    scoreLabel: "Percentage",
    year: "2021 – 2023",
  },
];

export const areasOfInterest: string[] = [
  "Application Development",
  "Generative AI",
  "Cloud Technologies",
  "Enterprise Software",
];
