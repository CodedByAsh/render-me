export type PersonalInfo = {
  name: string;
  title: string; 
  profilePicture?: string; 
};

export type Education = {
  school: string;
  degree: string;
  startDate: string; // ISO string or "YYYY-MM"
  endDate?: string; // Optional for ongoing
};

export type Experience = {
  company: string;
  position: string;
  CompanyLogo?: string; // URL to the company logo
  startDate: string;
  endDate?: string;
  description?: string;
};

export type Project = {
  name: string;
  description: string;
  link?: string;
  technologies?: string[];
};

export type Skill = {
  image: string; 
  title: string;
  level: number
};

export type SocialMedia = {

  name: string
  image: string; // URL to the platform's logo
  url: string;
};

export type Contact = {
  phone: string;
  email: string;
  address?: string;
};

export type Portfolio = {
  name: string;
  creator: string;
  link: string;
};

export type About = {
  summary: string;
};

export type Expertise = {
  logo: string; // URL to the logo image
  area: string;
  level: number;
};

export type Hobby = {
  name: string;
  icon?: string;
};

// Main ResumeData type (expand as you add forms)
export type ResumeData = {
  personalInfo: PersonalInfo;
  education?: Education[];
  experience?: Experience[];
  projects?: Project[];
  skills?: Skill[];
  socialMedia?: SocialMedia[];
  contact?: Contact;
  portfolio?: Portfolio;
  about?: About;
  expertise?: Expertise[];
  hobbies?: Hobby[];
};

export type HandleDeletedProps = {
  index: number;
  section: keyof ResumeData;
  setter: (data: any[]) => void; // Generic setter for the section
}


export type publicRouteEditorProps = {
  readOnly?: boolean;
}