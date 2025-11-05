
export interface GeneratedCode {
  html: string;
  css: string;
  javascript: string;
}

export interface WebsiteIdea {
  title: string;
  description: string;
}

export interface UploadedImage {
  base64: string;
  mimeType: string;
}

export type Plan = 'starter' | 'creator' | 'business' | null;

export interface UserStatus {
  plan: Plan;
  pageCredits: number;
  ideaCredits: number;
  deployCredits: number;
}

export type Page = 'home' | 'idea' | 'community';

export interface CommunityPost extends GeneratedCode {
  id: string;
  prompt: string;
  user: string;
  timestamp: string;
}

export interface CommunityGroup {
    id: string;
    name: string;
    description: string;
    members: number;
    privacy: 'public' | 'private';
}
