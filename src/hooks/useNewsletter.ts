import { useState } from "react";
import { db } from "../firebase";

// Import Firebase functions dynamically when needed
const getFirebaseFirestoreFunctions = async () => {
  const { collection, addDoc, query, where, getDocs } = await import('firebase/firestore');
  return { collection, addDoc, query, where, getDocs };
};

interface NewsletterSubscription {
  email: string;
  timestamp: Date;
  source: string;
}

export const useNewsletter = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const subscribeToNewsletter = async (email: string): Promise<boolean> => {
    // Reset previous states
    setError(null);
    setIsSubmitting(true);
    setIsSubmitted(false);

    try {
      // Validate email
      if (!validateEmail(email)) {
        throw new Error("Veuillez entrer une adresse email valide.");
      }

      const { collection, query, where, getDocs, addDoc } = await getFirebaseFirestoreFunctions();
      
      // Check if email already exists in newsletter collection
      const q = query(
        collection(db, "newsletter"),
        where("email", "==", email)
      );
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        throw new Error(
          "Cette adresse email est déjà inscrite à la newsletter."
        );
      }

      // Add email to newsletter collection
      const subscriptionData: NewsletterSubscription = {
        email: email.toLowerCase(),
        timestamp: new Date(),
        source: "website",
      };

      await addDoc(collection(db, "newsletter"), subscriptionData);

      // Set success state
      setIsSubmitted(true);
      return true;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Une erreur inconnue s'est produite.";
      setError(errorMessage);
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    isSubmitting,
    isSubmitted,
    error,
    subscribeToNewsletter,
    validateEmail,
  };
};
