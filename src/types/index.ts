// User Types
export interface User {
  id: number;
  unique_id: string;
  email: string;
  name: string;
  bio?: string;
  website?: string;
  avatar_url?: string;
  application_status: 'pending' | 'approved' | 'rejected';
  verified_at?: string;
  niche?: string;
  portfolio_links?: string;
  social_media?: string;
  proof_of_work?: string;
  years_of_experience?: number;
  professional_background?: string;
  accepted_pledge: boolean;
  pledge_accepted_at?: string;
  created_at: string;
  updated_at: string;
}

// Auth Types
export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
  niche: string;
}

// Application Types
export interface Application {
  id: number;
  user_id: number;
  niche: string;
  motivation: string;
  portfolio_description: string;
  status: 'pending' | 'under_review' | 'approved' | 'rejected';
  reviewed_by?: number;
  reviewed_at?: string;
  review_notes?: string;
  rejection_reason?: string;
  created_at: string;
  updated_at: string;
}

export interface ApplicationFormData {
  niche: string;
  motivation: string;
  portfolio_links: string[];
  years_of_experience: number;
  professional_background: string;
  ai_usage_declaration: string;
  ai_tools_used: string[];
}

// Certificate Types
export interface Certificate {
  id: number;
  user_id: number;
  certificate_id: string;
  ai_usage_declaration: string;
  ai_tools_used?: string;
  human_contribution_percentage?: number;
  badge_style: string;
  badge_color: string;
  is_active: boolean;
  issued_at: string;
  revoked_at?: string;
  revocation_reason?: string;
}

export interface CertificateState {
  certificate: Certificate | null;
  publicCertificate: Certificate | null;
  badgeCode: BadgeCode | null;
  isLoading: boolean;
  error: string | null;
}

export interface BadgeCode {
  html: string;
  markdown: string;
}

// Subscription Types
export interface Subscription {
  id: number;
  user_id: number;
  stripe_customer_id?: string;
  stripe_subscription_id?: string;
  status: 'active' | 'cancelled' | 'past_due' | 'incomplete';
  current_period_start?: string;
  current_period_end?: string;
  cancel_at_period_end: boolean;
  created_at: string;
  updated_at: string;
}

// Report Types
export interface Report {
  id: number;
  certificate_id: number;
  reporter_email?: string;
  reporter_name?: string;
  reason: 'fully_ai_generated' | 'no_transparency' | 'low_quality' | 'plagiarism' | 'misleading' | 'other';
  evidence_links?: string;
  description: string;
  status: 'pending' | 'investigating' | 'resolved' | 'dismissed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  reviewed_by?: number;
  reviewed_at?: string;
  resolution_notes?: string;
  action_taken?: string;
  created_at: string;
  updated_at: string;
}

export interface ReportFormData {
  reason: Report['reason'];
  description: string;
  evidence_links: string[];
  reporter_email?: string;
  reporter_name?: string;
}

// Content Types
export interface ContentType {
  value: string;
  labelDE: string;
  labelEN: string;
}

export interface ReportReason {
  value: string;
  labelDE: string;
  labelEN: string;
  descriptionDE: string;
  descriptionEN: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

// User State
export interface UserState {
  profile: User | null;
  application: Application | null;
  isLoading: boolean;
  error: string | null;
}

// RootState (Redux)
export interface RootState {
  auth: AuthState;
  user: UserState;
  certificate: CertificateState;
}
