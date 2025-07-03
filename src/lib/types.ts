export type PersonalInfo = {
  name: string;
  email: string;
  contact: string;
};

export type Resume = {
  id: string;
  userId: string;
  title: string;
  isPublic: boolean;
  publicSlug: string;
  sections: ResumeSection[];
  createdAt: string;
  updatedAt: string;
};

export type ResumeSection = {
  id: string;
  type: "education" | "experience" | "skills";
  content: any;
};

export type Project = {
  id: string;
  title: string;
  link: string;
  description: string;
  image: string;
};

export type ResumeData = {
  personalInfo: PersonalInfo;
  projects: Project[];
  aboutMe: string;
};
