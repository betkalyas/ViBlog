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
  education: EducationExperienceItem[];
  experience: EducationExperienceItem[];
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

// Default content (empty)
const defaultLandingContent: LandingContent = {
  title: "",
  subtitle: "",
  primaryButtonText: "",
  secondaryButtonText: ""
};

const defaultAboutContent: AboutContent = {
  title: "",
  paragraphs: [],
  stats: []
};

const defaultEducation: EducationExperienceItem[] = [];

const defaultExperience: EducationExperienceItem[] = [];

const defaultProjects: Project[] = [];

const defaultBlog: BlogPost[] = [];

interface AdminContextType {
  user: User | null;
  userProfile: UserProfile | null;
  isAdmin: boolean;
  isAnonymous: boolean;
  isLoading: boolean;
  content: PortfolioContent;
  loginWithGoogle: () => Promise<void>;
  loginAnonymously: () => Promise<void>;
  logout: () => Promise<void>;
  updateContent: (newContent: PortfolioContent) => void;
  saveContent: () => Promise<void>;
  updateUserProfile: (profileData: Partial<UserProfile>) => Promise<void>;
  addEducationExperienceItem: (item: EducationExperienceItem) => Promise<void>;
  removeEducationExperienceItem: (id: string) => Promise<void>;
  addProject: (project: Project) => Promise<void>;
  removeProject: (id: string) => Promise<void>;
  addBlogPost: (post: BlogPost) => Promise<void>;
  removeBlogPost: (id: string) => Promise<void>;
}

export const AdminContext = createContext<AdminContextType | undefined>(undefined);

interface AdminProviderProps {
  children: ReactNode;
}

export const AdminProvider: React.FC<AdminProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [landingContent, setLandingContent] = useState<LandingContent>(defaultLandingContent);
  const [aboutContent, setAboutContent] = useState<AboutContent>(defaultAboutContent);
  const [education, setEducation] = useState<EducationExperienceItem[]>(defaultEducation);
  const [experience, setExperience] = useState<EducationExperienceItem[]>(defaultExperience);
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [blog, setBlog] = useState<BlogPost[]>(defaultBlog);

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

      // Load education
      const educationSnapshot = await getDocs(collection(db, "education"));
      if (!educationSnapshot.empty) {
        const educationData = educationSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as EducationExperienceItem));
        setEducation(educationData);
      }

      // Load experience
      const experienceSnapshot = await getDocs(collection(db, "experience"));
      if (!experienceSnapshot.empty) {
        const experienceData = experienceSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as EducationExperienceItem));
        setExperience(experienceData);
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
        } catch (error) {
          console.error("Error creating user profile:", error);
          setUserProfile(null);
          setIsAdmin(false);
        }
      } else {
        setUserProfile(null);
        setIsAdmin(false);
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

  // Get current content
  const getCurrentContent = (): PortfolioContent => {
    return {
      landing: landingContent,
      about: aboutContent,
      education,
      experience,
      projects,
      blog
    };
  };

  // Update content in state
  const updateContent = (newContent: PortfolioContent) => {
    setLandingContent(newContent.landing);
    setAboutContent(newContent.about);
    setEducation(newContent.education);
    setExperience(newContent.experience);
    setProjects(newContent.projects);
    setBlog(newContent.blog);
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
      
      // Save education items
      // First, delete all existing items
      const educationSnapshot = await getDocs(collection(db, "education"));
      const deleteEducationPromises = educationSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deleteEducationPromises);
      
      // Then add all current items
      const addEducationPromises = currentContent.education.map(item => 
        setDoc(doc(db, "education", item.id), item)
      );
      await Promise.all(addEducationPromises);
      
      // Save experience items
      // First, delete all existing items
      const experienceSnapshot = await getDocs(collection(db, "experience"));
      const deleteExperiencePromises = experienceSnapshot.docs.map(doc => deleteDoc(doc.ref));
      await Promise.all(deleteExperiencePromises);
      
      // Then add all current items
      const addExperiencePromises = currentContent.experience.map(item => 
        setDoc(doc(db, "experience", item.id), item)
      );
      await Promise.all(addExperiencePromises);
      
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

  const addEducationItem = async (item: EducationExperienceItem) => {
    const currentContent = getCurrentContent();
    const updatedEducation = [...currentContent.education, item];
    
    setEducation(updatedEducation);
    // Save to Firestore
    try {
      await setDoc(doc(db, "education", item.id), item);
    } catch (error) {
      console.error("Error adding education item:", error);
    }
  };

  const removeEducationItem = async (id: string) => {
    const currentContent = getCurrentContent();
    const updatedEducation = currentContent.education.filter(item => item.id !== id);
    
    setEducation(updatedEducation);
    // Remove from Firestore
    try {
      await deleteDoc(doc(db, "education", id));
    } catch (error) {
      console.error("Error removing education item:", error);
    }
  };

  const addExperienceItem = async (item: EducationExperienceItem) => {
    const currentContent = getCurrentContent();
    const updatedExperience = [...currentContent.experience, item];
    
    setExperience(updatedExperience);
    // Save to Firestore
    try {
      await setDoc(doc(db, "experience", item.id), item);
    } catch (error) {
      console.error("Error adding experience item:", error);
    }
  };

  const removeExperienceItem = async (id: string) => {
    const currentContent = getCurrentContent();
    const updatedExperience = currentContent.experience.filter(item => item.id !== id);
    
    setExperience(updatedExperience);
    // Remove from Firestore
    try {
      await deleteDoc(doc(db, "experience", id));
    } catch (error) {
      console.error("Error removing experience item:", error);
    }
  };

  const addProject = async (project: Project) => {
    const currentContent = getCurrentContent();
    const updatedProjects = [...currentContent.projects, project];
    
    setProjects(updatedProjects);
    // Save to Firestore
    try {
      await setDoc(doc(db, "projects", project.id), project);
    } catch (error) {
      console.error("Error adding project:", error);
    }
  };

  const removeProject = async (id: string) => {
    const currentContent = getCurrentContent();
    const updatedProjects = currentContent.projects.filter(project => project.id !== id);
    
    setProjects(updatedProjects);
    // Remove from Firestore
    try {
      await deleteDoc(doc(db, "projects", id));
    } catch (error) {
      console.error("Error removing project:", error);
    }
  };

  const addBlogPost = async (post: BlogPost) => {
    const currentContent = getCurrentContent();
    const updatedBlog = [...currentContent.blog, post];
    
    setBlog(updatedBlog);
    // Save to Firestore
    try {
      await setDoc(doc(db, "blog", post.id), post);
    } catch (error) {
      console.error("Error adding blog post:", error);
    }
  };

  const removeBlogPost = async (id: string) => {
    const currentContent = getCurrentContent();
    const updatedBlog = currentContent.blog.filter(post => post.id !== id);
    
    setBlog(updatedBlog);
    // Remove from Firestore
    try {
      await deleteDoc(doc(db, "blog", id));
    } catch (error) {
      console.error("Error removing blog post:", error);
    }
  };

  const value = {
    user,
    userProfile,
    isAdmin,
    isAnonymous,
    isLoading,
    content: getCurrentContent(),
    loginWithGoogle,
    loginAnonymously,
    logout,
    updateContent,
    saveContent,
    updateUserProfile,
    addEducationItem,
    removeEducationItem,
    addExperienceItem,
    removeExperienceItem,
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