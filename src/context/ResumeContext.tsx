"use client";

import { useAuth } from "@/lib/authContext";
import { PersonalInfo, Project, ResumeData } from "@/lib/types";
import React, { createContext, useContext, useEffect, useState } from "react";

type ResumeContextType = {
  resumeData: ResumeData | null;
  setPersonalInfo: (info: PersonalInfo) => void;
  setAboutMe: (about: string) => void;
  setProjects: (projects: []) => void;
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider = ({ children }: { children: React.ReactNode }) => {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  // Data fetch from database when componenet mounts
  useEffect(() => {
    const fetchResume = async () => {
      if (!user) return;
      setLoading(false);
      try {
        const resp = await fetch(`/api/resume?uid=${user.uid}`);
        if (resp.ok) {
          const data = await resp.json();
          setResumeData(data);
        }
      } catch (error) {
        console.log("No data was found", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [user]);

  //setter methods
  const setPersonalInfo = async (info: PersonalInfo) => {
    setResumeData((prev) =>
      prev
        ? { ...prev, personalInfo: info }
        : { personalInfo: info, projects: [], aboutMe: "" }
    );

    if (!user) {
      console.error("User is not authenticated.");
      return;
    }

    try {
      const response = await fetch("/api/resume", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          uid: user.uid,
          formData: { personalInfo: info },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to set personal info");
      }
    } catch (error) {
      console.error("Failed to set personal info:", error);
    }
  };

  const setAboutMe = (about: string) => {
    setResumeData((prev) =>
      prev
        ? { ...prev, aboutMe: about }
        : {
            personalInfo: { name: "", email: "", contact: "" },
            aboutMe: about,
            projects: [],
          }
    );
  };

  const setProjects = (projects: Project[]) => {
    setResumeData((prev) =>
      prev
        ? { ...prev, projects: projects }
        : {
            projects: projects,
            aboutMe: "",
            personalInfo: { name: "", email: "", contact: "" },
          }
    );
  };

  return (
    <ResumeContext.Provider
      value={{ resumeData, setAboutMe, setProjects, setPersonalInfo }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export const useResumeContext = () => {
  const context = useContext(ResumeContext);
  if (!context)
    throw new Error("UseResumeContext must be used within ResumeProvider");
  return context;
};
