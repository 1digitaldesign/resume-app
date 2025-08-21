export interface ImpactMetric {
  value: string;
  label: string;
  category: 'cost-savings' | 'efficiency' | 'modernization' | 'performance' | 'users' | 'research' | 'security';
}

export interface Experience {
  id?: string;
  company: string;
  role: string;
  duration: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  type: 'federal' | 'private' | 'consulting' | 'contract';
  description?: string;
  highlights: string[];
  impactMetrics: ImpactMetric[];
  technologies: string[];
  keyAchievements: string[];
}

export interface SkillCategory {
  category: 'technical' | 'leadership' | 'domain' | 'certifications';
  skills: Skill[];
}

export interface Skill {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert' | number;
  yearsExperience?: number;
  years?: number;
  category?: string;
  isCore?: boolean;
}

export interface SkillsData {
  technical?: Skill[];
  leadership?: Skill[];
  domain?: Skill[];
  certifications?: string[];
}

export interface Education {
  degree: string;
  institution: string;
  graduationYear?: string;
  year?: string;
  location?: string;
  gpa?: string;
  honors?: string[];
  relevantCoursework?: string[];
}

export interface Achievement {
  title: string;
  description: string;
  impact: string;
  date?: string;
  year?: string;
  category?: 'award' | 'certification' | 'project' | 'leadership';
  metrics?: ImpactMetric[];
}

export interface ContactInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  phone?: string;
  location: string;
  linkedin?: string;
  github?: string;
  website?: string;
}

export interface ResumeData {
  contactInfo: ContactInfo;
  summary: {
    brief: string;
    detailed: string;
    keyStrengths: string[];
    yearsExperience: number;
  };
  experience: Experience[];
  skills: SkillCategory[] | SkillsData;
  education: Education[];
  achievements: Achievement[];
  quickHighlights?: {
    topAchievements: string[];
    coreCompetencies: string[];
    impactNumbers: ImpactMetric[];
  };
  quickView?: {
    topAchievements: string[];
    coreCompetencies: string[];
    impactNumbers: ImpactMetric[];
  };
  publications?: any[];
}

export interface ResumeSection {
  id: string;
  title: string;
  icon: string;
  estimatedReadTime: number; // in seconds
}