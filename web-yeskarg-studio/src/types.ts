export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string; // Lucide icon name to map dynamically
  badge?: string;
  features: string[];
  techStack: string[];
  resultsStat: string;
  resultsLabel: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  subtitle: string;
  category: "web" | "ecommerce" | "video" | "redes" | "graphic";
  image: string;
  metric: string;
  description: string;
  features: string[];
  techUsed: string[];
  duration: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  text: string;
  rating: number;
  highlightStat?: string;
  highlightLabel?: string;
}

export interface CalculatorOption {
  id: string;
  label: string;
  price: number;
  description: string;
}

export interface CalculatorState {
  serviceType: "web" | "ecommerce" | "video" | "redes" | "graphic";
  tier: "basic" | "professional" | "premium";
  extras: string[];
  timeline: "standard" | "fast" | "express";
}

export interface AutomationSequenceStep {
  id: string;
  title: string;
  desc: string;
  status: "idle" | "running" | "success" | "skipped";
}
