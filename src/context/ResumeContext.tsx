"use client";

import { useAuth } from "@/lib/authContext";
import {
  About,
  Contact,
  Education,
  Experience,
  Expertise,
  Hobby,
  PersonalInfo,
  Portfolio,
  Project,
  ResumeData,
  Skill,
  SocialMedia,
} from "@/lib/types";
import { getEmptyResumeData } from "@/lib/utils";
import React, { createContext, useContext, useEffect, useState } from "react";
import { useParams } from "next/navigation";

type ResumeContextType = {
  resumeData: ResumeData | null;
  setPersonalInfo: (info: PersonalInfo) => void;
  setEducation: (education: Education[]) => void;
  setExperience: (experience: Experience[]) => void;
  setProjects: (projects: Project[]) => void;
  setSkills: (skills: Skill[]) => void;
  setSocialMedia: (socialMedia: SocialMedia[]) => void;
  setContact: (contact: Contact) => void;
  setPortfolio: (portfolio: Portfolio) => void;
  setAbout: (about: About) => void;
  setExpertise: (expertise: Expertise[]) => void;
  setHobbies: (hobbies: Hobby[]) => void;
};

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider = ({ children }: { children: React.ReactNode }) => {
  const [resumeData, setResumeData] = useState<ResumeData | null>(null);
  const [_loading, setLoading] = useState(true);
  const { user } = useAuth();
  const params = useParams();

  // Data fetch from database when componenet mounts
  useEffect(() => {
    const fetchResume = async () => {
      const uid = user?.uid || params?.uid;
      if (!uid) return;
      setLoading(false);
      try {
        const resp = await fetch(`/api/resume?uid=${uid}`);
        if (resp.ok) {
          const data = await resp.json();
          setResumeData(data);
        }
      } catch (_error) {
        console.log("No data was found", _error);
      } finally {
        setLoading(false);
      }
    };

    fetchResume();
  }, [user, params]);

  //setter methods
  const setPersonalInfo = async (info: PersonalInfo) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, personalInfo: info }
        : { ...getEmptyResumeData(), personalInfo: info };
      postResume(updated, { personalInfo: info });
      return updated;
    });
  };

  const setEducation = async (education: Education[]) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, education }
        : { ...getEmptyResumeData(), education };
      postResume(updated, { education });
      return updated;
    });
  };

  const setExperience = async (experience: Experience[]) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, experience }
        : { ...getEmptyResumeData(), experience };
      postResume(updated, { experience });
      return updated;
    });
  };

  const setProjects = async (projects: Project[]) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, projects }
        : { ...getEmptyResumeData(), projects };
      postResume(updated, { projects });
      return updated;
    });
  };

  const setSkills = async (skills: Skill[]) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, skills }
        : { ...getEmptyResumeData(), skills };
      postResume(updated, { skills });
      return updated;
    });
  };

  const setSocialMedia = async (socialMedia: SocialMedia[]) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, socialMedia }
        : { ...getEmptyResumeData(), socialMedia };
      postResume(updated, { socialMedia });
      return updated;
    });
  };

  const setContact = async (contact: Contact) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, contact }
        : { ...getEmptyResumeData(), contact };
      postResume(updated, { contact });
      return updated;
    });
  };

  const setPortfolio = async (portfolio: Portfolio) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, portfolio }
        : { ...getEmptyResumeData(), portfolio };
      postResume(updated, { portfolio });
      return updated;
    });
  };

  const setAbout = async (about: About) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, about }
        : { ...getEmptyResumeData(), about };
      postResume(updated, { about });
      return updated;
    });
  };

  const setExpertise = async (expertise: Expertise[]) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, expertise }
        : { ...getEmptyResumeData(), expertise };
      postResume(updated, { expertise });
      return updated;
    });
  };

  const setHobbies = async (hobbies: Hobby[]) => {
    setResumeData((prev) => {
      const updated = prev
        ? { ...prev, hobbies }
        : { ...getEmptyResumeData(), hobbies };
      postResume(updated, { hobbies });
      return updated;
    });
  };

  // Helper for posting to API
  const postResume = async (updated: ResumeData, formData: object) => {
    if (!user) return;
    try {
      await fetch("/api/resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid: user.uid, formData }),
      });
    } catch (error) {
      console.error("Failed to update resume:", error);
    }
  };

  return (
    <ResumeContext.Provider
      value={{
        resumeData,
        setPersonalInfo,
        setEducation,
        setExperience,
        setProjects,
        setSkills,
        setSocialMedia,
        setContact,
        setPortfolio,
        setAbout,
        setExpertise,
        setHobbies,
      }}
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
