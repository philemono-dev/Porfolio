export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  problem: string;
  solution: string;
  impact: string;
  technologies: string[];
  year: string;
  status: 'completed' | 'ongoing' | 'concept';
  image?: string;
  link?: string;
  github?: string;
  color: 'mint' | 'coral' | 'aqua' | 'lilac' | 'sunny';
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  publishedAt: string;
  readTime: number;
  tags: string[];
  featured: boolean;
  image?: string;
}

export interface TechCategory {
  id: string;
  name: string;
  description: string;
  caption: string;
  technologies: Technology[];
  color: 'mint' | 'coral' | 'aqua' | 'lilac' | 'sunny';
}

export interface Technology {
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  years: number;
  icon?: string;
}
