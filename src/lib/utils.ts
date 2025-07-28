import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResumeData } from "./types";



export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getEmptyResumeData(): ResumeData {
  return {
    personalInfo: {
      name: "",
      title: "", // <-- must be present!
      profilePicture: "",
    },
    education: [],
    experience: [],
    projects: [],
    skills: [],
    socialMedia: [],
    contact: {
      phone: "",
      email: "",
      address: "",
    },
    portfolio: {
      name: "",
      creator: "",
      link: "",
    },
    about: {
      summary: "",
    },
    expertise: [],
    hobbies: [],
  };
}

export const handleDeleted = <T>(
  index: number,
  arr: T[],
  setter: (value: T[]) => void
) => {
  if (Array.isArray(arr)) {
    const updatedData = arr.filter((_, i) => i !== index);
    setter(updatedData);
  }
};