export type FormValue = {
  name: string;
  email: string;
  contact: string;
};

export type UserInfo = {
  name: string;
  email: string;
  contact: number;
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
