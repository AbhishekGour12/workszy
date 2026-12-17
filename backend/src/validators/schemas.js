const { z } = require('zod');

const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  phone: z.string().optional(),
});

const loginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(1, 'Password is required'),
});

const forgotPasswordSchema = z.object({
  email: z.string().email('Valid email is required'),
});

const resetPasswordSchema = z.object({
  token: z.string().min(10, 'Invalid reset token'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, 'Current password is required'),
  newPassword: z.string().min(6, 'New password must be at least 6 characters'),
});

const profileUpdateSchema = z.object({
  fullName: z.string().min(2).optional(),
  phone: z.string().optional().nullable(),
  skills: z.array(z.string()).optional(),
  portfolioUrl: z.string().url().or(z.literal('')).optional().nullable(),
  linkedinUrl: z.string().url().or(z.literal('')).optional().nullable(),
  bio: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
});

const opportunitySchema = z.object({
  categoryId: z.string().uuid('Valid category ID is required'),
  title: z.string().min(3, 'Title is required'),
  opportunityType: z.enum(['JOB', 'FREELANCE', 'INTERNSHIP', 'REMOTE', 'PROJECT']),
  employmentType: z.string().optional().nullable(),
  shortDescription: z.string().min(10, 'Short description is required'),
  description: z.string().min(10, 'Description is required'),
  responsibilities: z.string().optional().nullable(),
  requirements: z.string().optional().nullable(),
  experienceLevel: z.string().optional().nullable(),
  compensationText: z.string().optional().nullable(),
  location: z.string().optional().nullable(),
  workMode: z.enum(['REMOTE', 'ONSITE', 'HYBRID']).default('REMOTE'),
  openingsCount: z.coerce.number().int().min(1).default(1),
  deadline: z.string().optional().nullable(),
  publicCompanyName: z.string().optional().nullable(),
  privateClientName: z.string().optional().nullable(),
  privateContactPerson: z.string().optional().nullable(),
  privateEmail: z.string().email().or(z.literal('')).optional().nullable(),
  privatePhone: z.string().optional().nullable(),
  privateWhatsapp: z.string().optional().nullable(),
  privateApplicationUrl: z.string().url().or(z.literal('')).optional().nullable(),
  privateInstructions: z.string().optional().nullable(),
  unlockCost: z.coerce.number().int().min(0).default(10),
  rating: z.coerce.number().min(1).max(5).default(5),
  isFeatured: z.boolean().default(false),
  status: z.enum(['DRAFT', 'PUBLISHED', 'EXPIRED', 'ARCHIVED']).default('PUBLISHED'),
  skillIds: z.array(z.string().uuid()).optional(),
});

const creditPackageSchema = z.object({
  name: z.string().min(2),
  description: z.string().optional().nullable(),
  priceInr: z.coerce.number().int().min(1),
  credits: z.coerce.number().int().min(1),
  isPopular: z.boolean().default(false),
  isActive: z.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
});

const creditAdjustmentSchema = z.object({
  userId: z.string().uuid(),
  amount: z.coerce.number().int().refine((n) => n !== 0, 'Amount cannot be zero'),
  reason: z.string().min(3, 'Reason is required for audit log'),
});

const createOrderSchema = z.object({
  packageId: z.string().uuid(),
  idempotencyKey: z.string().optional(),
});

const verifyPaymentSchema = z.object({
  paymentRequestId: z.string().min(1).optional(),
  paymentId: z.string().min(1).optional(),
  paymentStatus: z.string().optional(),
  razorpayOrderId: z.string().min(1).optional(),
  razorpayPaymentId: z.string().min(1).optional(),
  razorpaySignature: z.string().min(1).optional(),
});

const supportTicketSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10),
});

module.exports = {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  profileUpdateSchema,
  opportunitySchema,
  creditPackageSchema,
  creditAdjustmentSchema,
  createOrderSchema,
  verifyPaymentSchema,
  supportTicketSchema,
};
