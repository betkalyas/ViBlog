// Main content types
export interface LandingContent {
  title: string;
  subtitle: string;
  primaryButtonText: string;
  secondaryButtonText: string;
}

export interface AboutContent {
  title: string;
  paragraphs: string[];
  stats: {
    number: string;
    label: string;
  }[];
}

// Education and Experience types
export interface EducationItem {
  id: string;
  order: number;
  title: string;
  equiMifi: string;
  subtitle: string;
  institute: string;
  from: string;
  to: string;
  city: string;
  country: string;
  tages: string[];
  icon: string;
}

export interface ExperienceItem {
  id: string;
  order: number;
  title: string;
  company: string;
  from: string;
  to: string;
  city: string;
  country: string;
  description: string;
  tasks: string[];
  tags: string[];
  icon: string;
}

export interface Project {
  id: string;
  order: number;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  imageUrl: string;
}

export interface BlogPost {
  id: string;
  order: number;
  title: string;
  description: string;
  date: string;
  author: string;
  readTime: string;
  category: string[];
}

// User profile type
export interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  role: "admin" | "editor" | "user" | "anonymous";
  createdAt: Date;
  lastLoginAt: Date;
}

// Main portfolio content type
export interface PortfolioContent {
  landing: LandingContent;
  about: AboutContent;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: Project[];
  blog: BlogPost[];
}
