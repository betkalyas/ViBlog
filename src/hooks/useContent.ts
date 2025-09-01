import { useState, useCallback } from 'react';
import { db } from '../firebase';
import type { 
  LandingContent, 
  AboutContent, 
  EducationItem, 
  ExperienceItem, 
  Project, 
  BlogPost,
  ViBlogContent
} from '../types';

// Import Firebase functions dynamically when needed
const getFirebaseFunctions = async () => {
  const { doc, getDoc, setDoc, collection, getDocs, deleteDoc } = await import('firebase/firestore');
  return { doc, getDoc, setDoc, collection, getDocs, deleteDoc };
};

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

const defaultEducation: EducationItem[] = [];
const defaultExperience: ExperienceItem[] = [];
const defaultProjects: Project[] = [];
const defaultBlog: BlogPost[] = [];

export const useContent = () => {
  const [landingContent, setLandingContent] = useState<LandingContent>(defaultLandingContent);
  const [aboutContent, setAboutContent] = useState<AboutContent>(defaultAboutContent);
  const [education, setEducation] = useState<EducationItem[]>(defaultEducation);
  const [experience, setExperience] = useState<ExperienceItem[]>(defaultExperience);
  const [projects, setProjects] = useState<Project[]>(defaultProjects);
  const [blog, setBlog] = useState<BlogPost[]>(defaultBlog);

  // Load content from Firestore
  const loadContentFromFirestore = useCallback(async () => {
    try {
      const { doc, getDoc, collection, getDocs } = await getFirebaseFunctions();
      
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
        const educationData = educationSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as EducationItem));
        setEducation(educationData);
      }

      // Load experience
      const experienceSnapshot = await getDocs(collection(db, "experience"));
      if (!experienceSnapshot.empty) {
        const experienceData = experienceSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ExperienceItem));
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
  }, []);

  // Get current content
  const getCurrentContent = useCallback((): ViBlogContent => {
    return {
      landing: landingContent,
      about: aboutContent,
      education,
      experience,
      projects,
      blog
    };
  }, [landingContent, aboutContent, education, experience, projects, blog]);

  // Update content in state
  const updateContent = (newContent: ViBlogContent) => {
    setLandingContent(newContent.landing);
    setAboutContent(newContent.about);
    setEducation(newContent.education);
    setExperience(newContent.experience);
    setProjects(newContent.projects);
    setBlog(newContent.blog);
  };

  // Save all content to Firestore
  const saveContent = async () => {
    try {
      const { doc, setDoc, collection, getDocs, deleteDoc } = await getFirebaseFunctions();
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
      
    } catch (error) {
      console.error("Error saving content:", error);
    }
  };

  const addEducationItem = async (item: EducationItem) => {
    const currentContent = getCurrentContent();
    const updatedEducation = [...currentContent.education, item];
    
    setEducation(updatedEducation);
    // Save to Firestore
    try {
      const { doc, setDoc } = await getFirebaseFunctions();
      await setDoc(doc(db, "education", item.id), item);
    } catch (error) {
      console.error("Error adding education item:", error);
    }
  };

  const updateEducationItem = async (item: EducationItem) => {
    const currentContent = getCurrentContent();
    const updatedEducation = currentContent.education.map(edu => 
      edu.id === item.id ? item : edu
    );
    
    setEducation(updatedEducation);
    // Save to Firestore
    try {
      const { doc, setDoc } = await getFirebaseFunctions();
      await setDoc(doc(db, "education", item.id), item);
    } catch (error) {
      console.error("Error updating education item:", error);
    }
  };

  const removeEducationItem = async (id: string) => {
    const currentContent = getCurrentContent();
    const updatedEducation = currentContent.education.filter(item => item.id !== id);
    
    setEducation(updatedEducation);
    // Remove from Firestore
    try {
      const { doc, deleteDoc } = await getFirebaseFunctions();
      await deleteDoc(doc(db, "education", id));
    } catch (error) {
      console.error("Error removing education item:", error);
    }
  };

  const addExperienceItem = async (item: ExperienceItem) => {
    const currentContent = getCurrentContent();
    const updatedExperience = [...currentContent.experience, item];
    
    setExperience(updatedExperience);
    // Save to Firestore
    try {
      const { doc, setDoc } = await getFirebaseFunctions();
      await setDoc(doc(db, "experience", item.id), item);
    } catch (error) {
      console.error("Error adding experience item:", error);
    }
  };

  const updateExperienceItem = async (item: ExperienceItem) => {
    const currentContent = getCurrentContent();
    const updatedExperience = currentContent.experience.map(exp => 
      exp.id === item.id ? item : exp
    );
    
    setExperience(updatedExperience);
    // Save to Firestore
    try {
      const { doc, setDoc } = await getFirebaseFunctions();
      await setDoc(doc(db, "experience", item.id), item);
    } catch (error) {
      console.error("Error updating experience item:", error);
    }
  };

  /**
   * Remove an experience item by ID
   * Updates both local state and Firestore
   */
  const removeExperienceItem = useCallback(async (id: string) => {
    try {
      // Get current content and filter out the item to be removed
      const currentContent = getCurrentContent();
      const updatedExperience = currentContent.experience.filter(item => item.id !== id);
      
      // Update local state
      setExperience(updatedExperience);
      
      // Remove from Firestore
      const { deleteDoc, doc } = await import('firebase/firestore');
      const { db } = await import('../firebase');
      await deleteDoc(doc(db, "experience", id));
      
      console.log(`Experience item with ID ${id} removed successfully`);
    } catch (error) {
      console.error("Error removing experience item:", error);
      throw error; // Re-throw to let the caller handle it
    }
  }, [getCurrentContent, setExperience]);

  const addProject = async (project: Project) => {
    const currentContent = getCurrentContent();
    const updatedProjects = [...currentContent.projects, project];
    
    setProjects(updatedProjects);
    // Save to Firestore
    try {
      const { doc, setDoc } = await getFirebaseFunctions();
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
      const { doc, deleteDoc } = await getFirebaseFunctions();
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
      const { doc, setDoc } = await getFirebaseFunctions();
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
      const { doc, deleteDoc } = await getFirebaseFunctions();
      await deleteDoc(doc(db, "blog", id));
    } catch (error) {
      console.error("Error removing blog post:", error);
    }
  };

  return {
    content: getCurrentContent(),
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
    setLandingContent,
    setAboutContent,
    setEducation,
    setExperience,
    setProjects,
    setBlog
  };
};