import { useState, useEffect } from 'react';
import { auth, googleProvider, db } from '../firebase';
import type { User } from 'firebase/auth';
import type { UserProfile } from '../types';

// Import Firebase functions dynamically when needed
const getFirebaseAuthFunctions = async () => {
  const { onAuthStateChanged, signInWithPopup, signOut, signInAnonymously } = await import('firebase/auth');
  return { onAuthStateChanged, signInWithPopup, signOut, signInAnonymously };
};

const getFirebaseFirestoreFunctions = async () => {
  const { doc, getDoc, setDoc, updateDoc } = await import('firebase/firestore');
  return { doc, getDoc, setDoc, updateDoc };
};

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Function to create or update user profile
  const createUserProfile = async (user: User): Promise<UserProfile> => {
    const { doc, getDoc, setDoc, updateDoc } = await getFirebaseFirestoreFunctions();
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
    let unsubscribe: () => void;
    
    getFirebaseAuthFunctions().then(({ onAuthStateChanged }) => {
      unsubscribe = onAuthStateChanged(auth, async (user) => {
        if (user) {
          setUser(user);
          setIsAnonymous(user.isAnonymous || false);
          
          // Create or update user profile
          try {
            const profile = await createUserProfile(user);
            setUserProfile(profile);
            
            // Check if user is admin
            setIsAdmin(profile.role === 'admin');
          } catch (error) {
            console.error("Error creating user profile:", error);
          }
        } else {
          setUser(null);
          setUserProfile(null);
          setIsAdmin(false);
          setIsAnonymous(false);
        }
        setIsLoading(false);
      });
    }).catch((error) => {
      console.error("Error importing Firebase auth functions:", error);
      setIsLoading(false);
    });

    // Cleanup subscription on unmount
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const loginWithGoogle = async () => {
    try {
      const { signInWithPopup } = await getFirebaseAuthFunctions();
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Error signing in with Google:", error);
    }
  };

  const loginAnonymously = async () => {
    try {
      const { signInAnonymously } = await getFirebaseAuthFunctions();
      await signInAnonymously(auth);
    } catch (error) {
      console.error("Error signing in anonymously:", error);
    }
  };

  const logout = async () => {
    try {
      const { signOut } = await getFirebaseAuthFunctions();
      await signOut(auth);
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  const updateUserProfile = async (profileData: Partial<UserProfile>) => {
    if (!user) return;
    
    try {
      const { doc, updateDoc } = await getFirebaseFirestoreFunctions();
      const userDocRef = doc(db, "users", user.uid);
      await updateDoc(userDocRef, profileData);
      
      // Update local state
      if (userProfile) {
        setUserProfile({
          ...userProfile,
          ...profileData
        });
      }
    } catch (error) {
      console.error("Error updating user profile:", error);
      throw error;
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
    logout,
    updateUserProfile
  };
};