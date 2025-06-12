export type ResumeInfo = {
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
