import React from 'react';

export interface StrategyResponse {
  gmbTips: string[];
  adHeadline: string;
  calendarIdea: string;
  projectedGrowth: { month: string; value: number }[];
  searchVolume: number;
  lostSalesEstimate: number;
  revenueScenarios: {
    pessimistic: string;
    conservative: string;
    optimistic: string;
  };
}

export interface ServiceItemProps {
  title: string;
  description: string;
  icon?: React.ReactNode; // Icon name stored as string in CMS, rendered dynamically
  iconName?: string;
}

export interface LeadData {
  id: string;
  date: string;
  name: string;
  phone: string;
  email: string;
  businessType: string;
  city: string;
  goal: string;
  estimatedLostRevenue: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SocialProofItem {
  value: string;
  label: string;
}

export interface SiteContent {
  scripts: {
    head: string; // Google Analytics, Pixel (Head)
    body: string; // GTM No-Script, Pixel (Body)
  };
  hero: {
    headline: string;
    subheadline: string;
    ctaText: string;
    badgeText: string;
  };
  socialProof: SocialProofItem[];
  painPoints: {
    title: string;
    subtitle: string;
    currentScenario: string[]; // List of pains
    astrusScenario: string[]; // List of solutions
  };
  services: {
    title: string;
    description: string;
    items: { title: string; description: string; iconName: string }[];
  };
  faq: {
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  contact: {
    title: string;
    description: string;
    phone: string;
    email: string;
    address: string;
  };
}