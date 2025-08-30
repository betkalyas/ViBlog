import { useState } from "react";
import { collection, addDoc, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";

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
        err instanceof Error
          ? err.message
          : "Une erreur est survenue lors de l'inscription.";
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
