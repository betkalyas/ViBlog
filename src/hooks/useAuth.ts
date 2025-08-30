import { useState, useEffect } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, signInAnonymously } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, googleProvider, db } from '../firebase';
import type { User } from 'firebase/auth';
import type { UserProfile } from '../types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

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

  // Check auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setUser(user);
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
        setUser(null);
        setUserProfile(null);
        setIsAdmin(false);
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

  return {
    user,
    userProfile,
    isAdmin,
    isAnonymous,
    isLoading,
    loginWithGoogle,
    loginAnonymously,
    logout
  };
};