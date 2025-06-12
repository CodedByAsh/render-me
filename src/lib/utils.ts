import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useAuth } from "./authContext";

import { doc, getDoc, getFirestore } from "firebase/firestore";
import { useEffect, useState } from "react";
import { ResumeInfo } from "./types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function useResumeData() {
  const { user } = useAuth();
  const [resumeData, setResumeData] = useState<ResumeInfo | null>(null);

  useEffect(() => {
    if (!user) return;

    const fetchResumeData = async () => {
      try {
        const db = getFirestore();
        const resumeRef = doc(db, "resume", user.uid);
        const docSnap = await getDoc(resumeRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setResumeData({
            name: data.name,
            email: data.email,
            contact: data.contact,
          });
        }
      } catch (error) {
        console.error("Error fetching resume data:", error);
      }
    };

    fetchResumeData();
  }, [user]);

  return { resumeData, setResumeData };
}
