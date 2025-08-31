// Main content types
export interface LandingContent {
  title: string;
  subtitle: string;
  primaryButtonText: string;
  secondaryButtonText: string;
}

export interface Stat {
  number: string;
  label: string;
  order: number;
}

export interface AboutContent {
  title: string;
  paragraphs: string[];
  stats: Stat[];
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
  tags: string[];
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

// Main ViBlog content type
export interface ViBlogContent {
  landing: LandingContent;
  about: AboutContent;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: Project[];
  blog: BlogPost[];
}
