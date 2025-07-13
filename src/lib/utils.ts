import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ResumeData } from "./types";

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
