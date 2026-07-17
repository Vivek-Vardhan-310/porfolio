export interface NavLink {
  label: string;
  href: string;
}

export interface Skill {
  name: string;
  icon: string;
  level: number; // 0-100
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: Skill[];
}

export interface ProjectFeature {
  text: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  features: string[];
  github?: string;
  liveDemo?: string;
  caseStudy?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  issuerLogo: string;
  image: string;
  status: string;
}

export interface Education {
  degree: string;
  field: string;
  institution: string;
  score: string;
  scoreLabel: string;
  year: string;
  description?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}
