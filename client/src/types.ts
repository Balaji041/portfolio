export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
};

export type Education = {
  degree: string;
  school: string;
  location: string;
  period: string;
  detail: string;
};

export type Resume = {
  profile: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    github: string;
    summary: string;
  };
  experience: Experience[];
  education: Education[];
  skills: {
    languages: string[];
    web: string[];
    tools: string[];
  };
  certifications: string[];
};
