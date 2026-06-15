export interface Service {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  features: string[];
  benefits: string[];
  iconName: string; // Used to dynamically map Lucide icons
  tag: string;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  category: string;
  role: string;
  description: string;
  fullChallenge: string;
  fullSolution: string;
  fullResult: string;
  tags: string[];
  imageUrl: string;
  completionYear: string;
  metrics: { label: string; value: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface Technology {
  name: string;
  description: string;
  experienceLevel: "Expert" | "Advanced" | "Proficient";
  iconName: string;
}

export interface TechCategory {
  id: string;
  title: string;
  items: Technology[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  imageUrl: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}
