import React, { createContext, useEffect } from 'react';
import { setPersistence, browserLocalPersistence } from 'firebase/auth';
import { auth } from '../firebase';
import type { ReactNode } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useContent } from '../hooks/useContent';
import type { 
  EducationItem, 
  ExperienceItem, 
  Project, 
  BlogPost, 
  ViBlogContent,
  UserProfile
} from '../types';

// Enable persistence for auth
setPersistence(auth, browserLocalPersistence)
  .catch((error) => {
    console.error("Error enabling auth persistence:", error);
  });

interface AdminContextType {
  user: import('firebase/auth').User | null;
  userProfile: UserProfile | null;
  isAdmin: boolean;
  isAnonymous: boolean;
  isLoading: boolean;
  content: ViBlogContent;
  loginWithGoogle: () => Promise<void>;
  loginAnonymously: () => Promise<void>;
  logout: () => Promise<void>;
  updateContent: (newContent: ViBlogContent) => void;
  saveContent: () => Promise<void>;
  updateUserProfile: (profileData: Partial<UserProfile>) => Promise<void>;
  addEducationItem: (item: EducationItem) => Promise<void>;
  updateEducationItem: (item: EducationItem) => Promise<void>;
  removeEducationItem: (id: string) => Promise<void>;
  addExperienceItem: (item: ExperienceItem) => Promise<void>;
  updateExperienceItem: (item: ExperienceItem) => Promise<void>;
  removeExperienceItem: (id: string) => Promise<void>;
  addProject: (project: Project) => Promise<void>;
  removeProject: (id: string) => Promise<void>;
  addBlogPost: (post: BlogPost) => Promise<void>;
  removeBlogPost: (id: string) => Promise<void>;
  setExperience: (experience: ExperienceItem[]) => void;
}

export const AdminContext = createContext<AdminContextType | undefined>(undefined);

interface AdminProviderProps {
  children: ReactNode;
}

export const AdminProvider: React.FC<AdminProviderProps> = ({ children }) => {
  const {
    user,
    userProfile,
    isAdmin,
    isAnonymous,
    isLoading,
    loginWithGoogle,
    loginAnonymously,
    logout
  } = useAuth();

  const {
    content,
    loadContentFromFirestore,
    updateContent,
    saveContent,
    addEducationItem,
    updateEducationItem,
    removeEducationItem,
    addExperienceItem,
    updateExperienceItem,
    removeExperienceItem,
    addProject,
    removeProject,
    addBlogPost,
    removeBlogPost,
    setExperience
  } = useContent();

  // Load content when auth state is determined
  useEffect(() => {
    if (!isLoading) {
      const loadContent = async () => {
        await loadContentFromFirestore();
      };
      
      loadContent();
    }
  }, [isLoading, loadContentFromFirestore]);

  const updateUserProfile = async (profileData: Partial<UserProfile>) => {
    // This function would need to be moved to useAuth hook
    // For now, we'll keep it here but it should be refactored
    console.warn("updateUserProfile needs to be implemented in useAuth hook");
    // Use profileData to avoid unused variable warning
    console.log(profileData);
  };

  const value = {
    user,
    userProfile,
    isAdmin,
    isAnonymous,
    isLoading,
    content,
    loginWithGoogle,
    loginAnonymously,
    logout,
    updateContent,
    saveContent,
    updateUserProfile,
    addEducationItem,
    updateEducationItem,
    removeEducationItem,
    addExperienceItem,
    updateExperienceItem,
    removeExperienceItem,
    addProject,
    removeProject,
    addBlogPost,
    removeBlogPost,
    setExperience
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};