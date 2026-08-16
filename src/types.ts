export type TechCategory = 'all' | 'mlops' | 'genai' | 'data_eng' | 'web_systems';

export interface ProjectMetric {
  label: string;
  value: string;
  subtext: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: TechCategory;
  badge: string;
  impactHighlight: string;
  roleLevel: string;
  githubUrl: string;
  liveDemoAvailable: boolean;
  architectureDiagramTitle: string;
  problem: string;
  solution: string;
  systemArchitecture: {
    overview: string;
    flowSteps: { step: number; title: string; description: string; latency?: string; tech: string }[];
    coreComponents: { name: string; role: string; benefit: string }[];
  };
  metrics: ProjectMetric[];
  techStack: string[];
  keyChallengesAndSolutions: { challenge: string; solution: string; outcome: string }[];
  codeSnippet?: {
    language: string;
    fileName: string;
    code: string;
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'internship' | 'fulltime' | 'education' | 'certification';
  achievements: string[];
  skills: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  credentialId?: string;
  badgeUrl?: string;
}

export interface SkillGroup {
  category: string;
  categorySlug: TechCategory;
  description: string;
  skills: {
    name: string;
    level: 'Expert' | 'Advanced' | 'Proficient';
    experienceTag: string;
    iconName?: string;
  }[];
}

export interface InquiryFormData {
  name: string;
  email: string;
  company: string;
  opportunityType: string;
  budget: string;
  message: string;
}
