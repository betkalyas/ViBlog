import React, { createContext, useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, signInAnonymously } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db, googleProvider } from '../firebase';
import type { ReactNode } from 'react';

// Define types for our content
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

export interface EducationExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  githubUrl: string;
  demoUrl: string;
  imageUrl: string;
}

export interface BlogPost {
  id: string;
  title: string;
  description: string;
  date: string;
  author: string;
  readTime: string;
  category: string;
}

export interface PortfolioContent {
  landing: LandingContent;
  about: AboutContent;
  educationExperience: EducationExperienceItem[];
  projects: Project[];
  blog: BlogPost[];
}

// Default content
const defaultContent: PortfolioContent = {
  landing: {
    title: "Welcome to My Portfolio",
    subtitle: "I'm a passionate developer creating beautiful and functional applications",
    primaryButtonText: "View My Work",
    secondaryButtonText: "Contact Me"
  },
  about: {
    title: "About Me",
    paragraphs: [
      "Hello! I'm a software developer with a passion for building beautiful and functional applications. I have experience in various technologies, including React, TypeScript, and Node.js. I'm always eager to learn new things and take on new challenges.",
      "With a strong foundation in computer science and years of hands-on experience, I've worked on projects ranging from small business websites to large-scale enterprise applications. My approach combines technical expertise with an eye for design, ensuring that every project I work on is both functional and aesthetically pleasing.",
      "When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge through blog posts and mentoring."
    ],
    stats: [
      { number: "50+", label: "Projects" },
      { number: "5+", label: "Years Experience" },
      { number: "20+", label: "Technologies" }
    ]
  },
  educationExperience: [
    {
      id: "1",
      title: "Software Engineer at Google",
      subtitle: "Mountain View, CA",
      date: "2022 - Present",
      description: "Working on the Gemini team, developing cutting-edge AI technologies. Responsible for full-stack development of web applications and APIs.",
      icon: "BankOutlined"
    },
    {
      id: "2",
      title: "University of California, Berkeley",
      subtitle: "Berkeley, CA",
      date: "2018 - 2022",
      description: "B.S. in Computer Science with a focus on Artificial Intelligence and Machine Learning. Graduated with honors and completed several research projects in collaboration with faculty.",
      icon: "BankOutlined"
    },
    {
      id: "3",
      title: "Frontend Developer Intern",
      subtitle: "TechStart Inc.",
      date: "2021 (Summer)",
      description: "Developed responsive web applications using React and TypeScript. Collaborated with design team to implement UI/UX improvements that increased user engagement by 25%.",
      icon: "CodeOutlined"
    }
  ],
  projects: [
    {
      id: "1",
      title: "E-Commerce Platform",
      description: "A full-featured e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, and payment processing.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      githubUrl: "#",
      demoUrl: "#",
      imageUrl: "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"
    },
    {
      id: "2",
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates, drag-and-drop interface, and team collaboration features.",
      tags: ["React", "Firebase", "Material UI", "WebSockets"],
      githubUrl: "#",
      demoUrl: "#",
      imageUrl: "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"
    },
    {
      id: "3",
      title: "Weather Dashboard",
      description: "A responsive weather dashboard that displays current conditions and forecasts for multiple locations with beautiful data visualizations.",
      tags: ["Vue.js", "D3.js", "OpenWeather API", "PWA"],
      githubUrl: "#",
      demoUrl: "#",
      imageUrl: "https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"
    }
  ],
  blog: [
    {
      id: "1",
      title: "Getting Started with React Hooks",
      description: "Learn how to use React Hooks to simplify your functional components and manage state effectively.",
      date: "May 15, 2025",
      author: "Alex Johnson",
      readTime: "5 min read",
      category: "React"
    },
    {
      id: "2",
      title: "Modern CSS Techniques for Responsive Design",
      description: "Explore cutting-edge CSS features that make creating responsive layouts easier than ever.",
      date: "April 28, 2025",
      author: "Alex Johnson",
      readTime: "8 min read",
      category: "CSS"
    },
    {
      id: "3",
      title: "Building Scalable APIs with Node.js",
      description: "Best practices for creating robust and scalable APIs using Node.js and Express.",
      date: "March 10, 2025",
      author: "Alex Johnson",
      readTime: "10 min read",
      category: "Node.js"
    }
  ]
};

interface AdminContextType {
  user: User | null;
  isAdmin: boolean;
  isEditor: boolean;
  isAnonymous: boolean;
  isLoading: boolean;
  content: PortfolioContent;
  previewContent: PortfolioContent | null;
  isPreviewMode: boolean;
  loginWithGoogle: () => Promise<void>;
  loginAnonymously: () => Promise<void>;
  logout: () => Promise<void>;
  updateContent: (newContent: PortfolioContent) => void;
  saveContent: () => Promise<void>;
  enablePreview: (previewContent: PortfolioContent) => void;
  disablePreview: () => void;
  publishContent: () => Promise<void>;
}

export const AdminContext = createContext<AdminContextType | undefined>(undefined);

interface AdminProviderProps {
  children: ReactNode;
}

export const AdminProvider: React.FC<AdminProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditor, setIsEditor] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [content, setContent] = useState<PortfolioContent>(defaultContent);
  const [previewContent, setPreviewContent] = useState<PortfolioContent | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Check auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        setIsAnonymous(user.isAnonymous || false);
        
        // Check if user is admin
        const adminDoc = await getDoc(doc(db, "admins", user.uid));
        if (adminDoc.exists()) {
          setIsAdmin(true);
          setIsEditor(true);
        } else {
          // Check if user is editor
          const editorDoc = await getDoc(doc(db, "editors", user.uid));
          setIsEditor(editorDoc.exists());
        }
        
        // Load content from Firestore
        const contentDoc = await getDoc(doc(db, "portfolio", "content"));
        if (contentDoc.exists()) {
          setContent(contentDoc.data() as PortfolioContent);
        }
      } else {
        setIsAdmin(false);
        setIsEditor(false);
        setIsAnonymous(false);
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Error signing in with Google:", error);
    }
  };

  const loginAnonymously = async () => {
    try {
      await signInAnonymously(auth);
    } catch (error) {
      console.error("Error signing in anonymously:", error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const updateContent = (newContent: PortfolioContent) => {
    if (isPreviewMode && previewContent) {
      setPreviewContent(newContent);
    } else {
      setContent(newContent);
    }
  };

  const saveContent = async () => {
    if (!user) return;
    
    try {
      await setDoc(doc(db, "portfolio", "content"), content);
      console.log("Content saved successfully");
    } catch (error) {
      console.error("Error saving content:", error);
    }
  };

  const enablePreview = (previewContent: PortfolioContent) => {
    setPreviewContent(previewContent);
    setIsPreviewMode(true);
  };

  const disablePreview = () => {
    setPreviewContent(null);
    setIsPreviewMode(false);
  };

  const publishContent = async () => {
    if (!user || !isAdmin) return;
    
    try {
      const contentToPublish = previewContent || content;
      await setDoc(doc(db, "portfolio", "content"), contentToPublish);
      setContent(contentToPublish);
      disablePreview();
      console.log("Content published successfully");
    } catch (error) {
      console.error("Error publishing content:", error);
    }
  };

  const value = {
    user,
    isAdmin,
    isEditor,
    isAnonymous,
    isLoading,
    content: isPreviewMode && previewContent ? previewContent : content,
    previewContent,
    isPreviewMode,
    loginWithGoogle,
    loginAnonymously,
    logout,
    updateContent,
    saveContent,
    enablePreview,
    disablePreview,
    publishContent
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};