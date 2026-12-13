export type UserRole = 'USER' | 'ADMIN' | 'SUPER_ADMIN';

export type OpportunityType = 'JOB' | 'FREELANCE' | 'INTERNSHIP' | 'REMOTE' | 'PROJECT';
export type WorkMode = 'REMOTE' | 'ONSITE' | 'HYBRID';

export interface Skill {
  id: string;
  name: string;
  slug: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
}

export interface PrivateDetails {
  clientName?: string | null;
  contactPerson?: string | null;
  email?: string | null;
  phone?: string | null;
  whatsapp?: string | null;
  applicationUrl?: string | null;
  instructions?: string | null;
}

export interface Opportunity {
  id: string;
  categoryId: string;
  category?: Category | null;
  skills: Skill[];
  title: string;
  slug: string;
  opportunityType: OpportunityType;
  employmentType?: string | null;
  shortDescription: string;
  description: string;
  responsibilities?: string | null;
  requirements?: string | null;
  experienceLevel?: string | null;
  compensationText?: string | null;
  location?: string | null;
  workMode: WorkMode;
  openingsCount: number;
  deadline?: string | null;
  publicCompanyName?: string | null;
  companyLogoUrl?: string | null;
  attachmentUrl?: string | null;
  unlockCost: number;
  rating?: number;
  isFeatured: boolean;
  status: 'DRAFT' | 'PUBLISHED' | 'EXPIRED' | 'ARCHIVED';
  unlocksCount: number;
  viewsCount: number;
  createdAt: string;
  updatedAt: string;
  isUnlocked: boolean;
  isSaved: boolean;
  publicApplicationUrl?: string | null;
  privateDetails: PrivateDetails | null;
}

export interface CreditPackage {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  priceInr: number;
  credits: number;
  isPopular: boolean;
  isActive: boolean;
  sortOrder: number;
}

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  totalPurchased: number;
  totalSpent: number;
  expiresAt?: string | null;
}

export interface WalletTransaction {
  id: string;
  type: 'CREDIT_PURCHASE' | 'OPPORTUNITY_UNLOCK' | 'ADMIN_ADJUSTMENT' | 'REFUND';
  direction: 'CREDIT' | 'DEBIT';
  amount: number;
  balanceAfter: number;
  description: string;
  referenceId?: string | null;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  isVerified: boolean;
  fullName: string;
  avatarUrl?: string | null;
  walletBalance?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  quote: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
