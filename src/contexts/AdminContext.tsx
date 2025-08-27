import React, { createContext, useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, signInAnonymously } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, collection, getDocs, deleteDoc } from 'firebase/firestore';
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

// Define type for user profile
export interface UserProfile {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
  role: 'admin' | 'editor' | 'user' | 'anonymous';
  createdAt: Date;
  lastLoginAt: Date;
}

// Default content
const defaultLandingContent: LandingContent = {
  title: "Welcome to My Portfolio",
  subtitle: "I'm a passionate developer creating beautiful and functional applications",
  primaryButtonText: "View My Work",
  secondaryButtonText: "Contact Me"
};

const defaultAboutContent: AboutContent = {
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
};

const defaultEducationExperience: EducationExperienceItem[] = [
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
];

const defaultProjects: Project[] = [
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
];

const defaultBlog: BlogPost[] = [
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
];

interface AdminContextType {
  user: User | null;
  userProfile: UserProfile | null;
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
  updateUserProfile: (profileData: Partial<UserProfile>) => Promise<void>;
  addEducationExperienceItem: (item: EducationExperienceItem) => void;
  removeEducationExperienceItem: (id: string) => void;
  addProject: (project: Project) => void;
  removeProject: (id: string) => void;
  addBlogPost: (post: BlogPost) => void;
  removeBlogPost: (id: string) => void;
}

export const AdminContext = createContext<AdminContextType | undefined>(undefined);

interface AdminProviderProps {
  children: ReactNode;
}

export const AdminProvider: React.FC<AdminProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditor, setIsEditor] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [landingContent, setLandingContent] = useState<LandingContent>(defaultLandingContent);
  const [aboutContent, setAboutContent] = useState<AboutContent>(defaultAboutContent);
  const [educationExperience, setEducationExperience] = useState<EducationExperienceItem[]>(defaultEducationExperience);
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [blog, setBlog] = useState<BlogPost[]>(defaultBlog);
  const [previewContent, setPreviewContent] = useState<PortfolioContent | null>(null);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Function to create or update user profile
  const createUserProfile = async (user: User): Promise<UserProfile> => {
    const userDocRef = doc(db, "users", user.uid);
    const userDoc = await getDoc(userDocRef);
    
    // Determine user role
    let role: 'admin' | 'editor' | 'user' | 'anonymous' = 'user';
    if (user.isAnonymous) {
      role = 'anonymous';
    } else {
      // Check if user is admin
      const adminDoc = await getDoc(doc(db, "admins", user.uid));
      if (adminDoc.exists()) {
        role = 'admin';
      } else {
        // Check if user is editor
        const editorDoc = await getDoc(doc(db, "editors", user.uid));
        if (editorDoc.exists()) {
          role = 'editor';
        }
      }
    }
    
    const userProfileData: UserProfile = {
      uid: user.uid,
      displayName: user.displayName,
      email: user.email,
      photoURL: user.photoURL,
      role,
      createdAt: userDoc.exists() ? (userDoc.data() as UserProfile).createdAt : new Date(),
      lastLoginAt: new Date()
    };
    
    if (userDoc.exists()) {
      // Update existing profile
      await updateDoc(userDocRef, {
        ...userProfileData,
        lastLoginAt: new Date()
      });
    } else {
      // Create new profile
      await setDoc(userDocRef, userProfileData);
    }
    
    return userProfileData;
  };

  // Load content from Firestore
  const loadContentFromFirestore = async () => {
    try {
      // Load landing content
      const landingDoc = await getDoc(doc(db, "content", "landing"));
      if (landingDoc.exists()) {
        setLandingContent(landingDoc.data() as LandingContent);
      }

      // Load about content
      const aboutDoc = await getDoc(doc(db, "content", "about"));
      if (aboutDoc.exists()) {
        setAboutContent(aboutDoc.data() as AboutContent);
      }

      // Load education and experience
      const educationSnapshot = await getDocs(collection(db, "educationExperience"));
      if (!educationSnapshot.empty) {
        const educationData = educationSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as EducationExperienceItem));
        setEducationExperience(educationData);
      }

      // Load projects
      const projectsSnapshot = await getDocs(collection(db, "projects"));
      if (!projectsSnapshot.empty) {
        const projectsData = projectsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
        setProjects(projectsData);
      }

      // Load blog posts
      const blogSnapshot = await getDocs(collection(db, "blog"));
      if (!blogSnapshot.empty) {
        const blogData = blogSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BlogPost));
        setBlog(blogData);
      }
    } catch (error) {
      console.error("Error loading content from Firestore:", error);
    }
  };

  // Load content when component mounts
  useEffect(() => {
    const loadContent = async () => {
      await loadContentFromFirestore();
      setIsLoading(false);
    };
    
    loadContent();
  }, []);

  // Check auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        setIsAnonymous(user.isAnonymous || false);
        
        // Create or update user profile
        try {
          const profile = await createUserProfile(user);
          setUserProfile(profile);
          
          // Set role flags based on profile
          setIsAdmin(profile.role === 'admin');
          setIsEditor(profile.role === 'editor' || profile.role === 'admin');
        } catch (error) {
          console.error("Error creating user profile:", error);
          setUserProfile(null);
          setIsAdmin(false);
          setIsEditor(false);
        }
      } else {
        setUserProfile(null);
        setIsAdmin(false);
        setIsEditor(false);
        setIsAnonymous(false);
      }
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

  // Get current content based on preview mode
  const getCurrentContent = (): PortfolioContent => {
    if (isPreviewMode && previewContent) {
      return previewContent;
    }
    return {
      landing: landingContent,
      about: aboutContent,
      educationExperience,
      projects,
      blog
    };
  };

  // Update content in state
  const updateContent = (newContent: PortfolioContent) => {
    if (isPreviewMode && previewContent) {
      setPreviewContent(newContent);
    } else {
      setLandingContent(newContent.landing);
      setAboutContent(newContent.about);
      setEducationExperience(newContent.educationExperience);
      setProjects(newContent.projects);
      setBlog(newContent.blog);
    }
  };

  // Save all content to Firestore
  const saveContent = async () => {
    if (!user) return;
    
    try {
      const currentContent = getCurrentContent();
      
      // Save landing content
      await setDoc(doc(db, "content", "landing"), currentContent.landing);
      
      // Save about content
      await setDoc(doc(db, "content", "about"), currentContent.about);
      
      // Save education and experience items
      // First, delete all existing items
      const educationSnapshot = await getDocs(collection(db, "educationExperience"));
      const deleteEducationPromises = educationSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deleteEducationPromises);
      
      // Then add all current items
      const addEducationPromises = currentContent.educationExperience.map(item => 
        setDoc(doc(db, "educationExperience", item.id), item)
      );
      await Promise.all(addEducationPromises);
      
      // Save projects
      // First, delete all existing projects
      const projectsSnapshot = await getDocs(collection(db, "projects"));
      const deleteProjectsPromises = projectsSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deleteProjectsPromises);
      
      // Then add all current projects
      const addProjectsPromises = currentContent.projects.map(project => 
        setDoc(doc(db, "projects", project.id), project)
      );
      await Promise.all(addProjectsPromises);
      
      // Save blog posts
      // First, delete all existing blog posts
      const blogSnapshot = await getDocs(collection(db, "blog"));
      const deleteBlogPromises = blogSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deleteBlogPromises);
      
      // Then add all current blog posts
      const addBlogPromises = currentContent.blog.map(post => 
        setDoc(doc(db, "blog", post.id), post)
      );
      await Promise.all(addBlogPromises);
      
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
      const contentToPublish = previewContent || getCurrentContent();
      
      // Save landing content
      await setDoc(doc(db, "content", "landing"), contentToPublish.landing);
      
      // Save about content
      await setDoc(doc(db, "content", "about"), contentToPublish.about);
      
      // Save education and experience items
      // First, delete all existing items
      const educationSnapshot = await getDocs(collection(db, "educationExperience"));
      const deleteEducationPromises = educationSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deleteEducationPromises);
      
      // Then add all current items
      const addEducationPromises = contentToPublish.educationExperience.map(item => 
        setDoc(doc(db, "educationExperience", item.id), item)
      );
      await Promise.all(addEducationPromises);
      
      // Save projects
      // First, delete all existing projects
      const projectsSnapshot = await getDocs(collection(db, "projects"));
      const deleteProjectsPromises = projectsSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deleteProjectsPromises);
      
      // Then add all current projects
      const addProjectsPromises = contentToPublish.projects.map(project => 
        setDoc(doc(db, "projects", project.id), project)
      );
      await Promise.all(addProjectsPromises);
      
      // Save blog posts
      // First, delete all existing blog posts
      const blogSnapshot = await getDocs(collection(db, "blog"));
      const deleteBlogPromises = blogSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deleteBlogPromises);
      
      // Then add all current blog posts
      const addBlogPromises = contentToPublish.blog.map(post => 
        setDoc(doc(db, "blog", post.id), post)
      );
      await Promise.all(addBlogPromises);
      
      // Update state
      setLandingContent(contentToPublish.landing);
      setAboutContent(contentToPublish.about);
      setEducationExperience(contentToPublish.educationExperience);
      setProjects(contentToPublish.projects);
      setBlog(contentToPublish.blog);
      
      disablePreview();
      console.log("Content published successfully");
    } catch (error) {
      console.error("Error publishing content:", error);
    }
  };

  const updateUserProfile = async (profileData: Partial<UserProfile>) => {
    if (!user) return;
    
    try {
      const userDocRef = doc(db, "users", user.uid);
      await updateDoc(userDocRef, profileData);
      
      // Update local profile state
      if (userProfile) {
        setUserProfile({
          ...userProfile,
          ...profileData
        });
      }
    } catch (error) {
      console.error("Error updating user profile:", error);
    }
  };

  const addEducationExperienceItem = async (item: EducationExperienceItem) => {
    const currentContent = getCurrentContent();
    const updatedEducation = [...currentContent.educationExperience, item];
    const updatedContent = {
      ...currentContent,
      educationExperience: updatedEducation
    };
    
    if (isPreviewMode) {
      setPreviewContent(updatedContent);
    } else {
      setEducationExperience(updatedEducation);
      // Save to Firestore
      try {
        await setDoc(doc(db, "educationExperience", item.id), item);
      } catch (error) {
        console.error("Error adding education/experience item:", error);
      }
    }
  };

  const removeEducationExperienceItem = async (id: string) => {
    const currentContent = getCurrentContent();
    const updatedEducation = currentContent.educationExperience.filter(item => item.id !== id);
    const updatedContent = {
      ...currentContent,
      educationExperience: updatedEducation
    };
    
    if (isPreviewMode) {
      setPreviewContent(updatedContent);
    } else {
      setEducationExperience(updatedEducation);
      // Remove from Firestore
      try {
        await deleteDoc(doc(db, "educationExperience", id));
      } catch (error) {
        console.error("Error removing education/experience item:", error);
      }
    }
  };

  const addProject = async (project: Project) => {
    const currentContent = getCurrentContent();
    const updatedProjects = [...currentContent.projects, project];
    const updatedContent = {
      ...currentContent,
      projects: updatedProjects
    };
    
    if (isPreviewMode) {
      setPreviewContent(updatedContent);
    } else {
      setProjects(updatedProjects);
      // Save to Firestore
      try {
        await setDoc(doc(db, "projects", project.id), project);
      } catch (error) {
        console.error("Error adding project:", error);
      }
    }
  };

  const removeProject = async (id: string) => {
    const currentContent = getCurrentContent();
    const updatedProjects = currentContent.projects.filter(project => project.id !== id);
    const updatedContent = {
      ...currentContent,
      projects: updatedProjects
    };
    
    if (isPreviewMode) {
      setPreviewContent(updatedContent);
    } else {
      setProjects(updatedProjects);
      // Remove from Firestore
      try {
        await deleteDoc(doc(db, "projects", id));
      } catch (error) {
        console.error("Error removing project:", error);
      }
    }
  };

  const addBlogPost = async (post: BlogPost) => {
    const currentContent = getCurrentContent();
    const updatedBlog = [...currentContent.blog, post];
    const updatedContent = {
      ...currentContent,
      blog: updatedBlog
    };
    
    if (isPreviewMode) {
      setPreviewContent(updatedContent);
    } else {
      setBlog(updatedBlog);
      // Save to Firestore
      try {
        await setDoc(doc(db, "blog", post.id), post);
      } catch (error) {
        console.error("Error adding blog post:", error);
      }
    }
  };

  const removeBlogPost = async (id: string) => {
    const currentContent = getCurrentContent();
    const updatedBlog = currentContent.blog.filter(post => post.id !== id);
    const updatedContent = {
      ...currentContent,
      blog: updatedBlog
    };
    
    if (isPreviewMode) {
      setPreviewContent(updatedContent);
    } else {
      setBlog(updatedBlog);
      // Remove from Firestore
      try {
        await deleteDoc(doc(db, "blog", id));
      } catch (error) {
        console.error("Error removing blog post:", error);
      }
    }
  };

  const value = {
    user,
    userProfile,
    isAdmin,
    isEditor,
    isAnonymous,
    isLoading,
    content: getCurrentContent(),
    previewContent,
    isPreviewMode,
    loginWithGoogle,
    loginAnonymously,
    logout,
    updateContent,
    saveContent,
    enablePreview,
    disablePreview,
    publishContent,
    updateUserProfile,
    addEducationExperienceItem,
    removeEducationExperienceItem,
    addProject,
    removeProject,
    addBlogPost,
    removeBlogPost
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};