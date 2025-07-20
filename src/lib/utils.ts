import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { HandleDeletedProps, ResumeData } from "./types";
import { useResumeContext } from "@/context/ResumeContext";


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getEmptyResumeData = () => {
  return {
    personalInfo: { name: "", email: "", contact: "" },
    education: [],
    experience: [],
    projects: [],
    skills: [],
    socialMedia: [],
    contact: { phone: "", email: "", address: "" },
    portfolio: { name: "", creator: "", link: "" },
    about: { summary: "" },
    expertise: [],
    hobbies: [],
  };
};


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