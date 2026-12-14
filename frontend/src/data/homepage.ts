export const WORKORA_THEME = {
  colors: {
    midnightNavy: '#08091D',
    deepNavy: '#0B1030',
    darkIndigo: '#15113F',
    deepPurple: '#24105C',
    purpleBlack: '#100A29',
    electricViolet: '#7135F5',
    neonPurple: '#8A45FF',
    deepViolet: '#5720DC',
    lavender: '#B49AFF',
    periwinkle: '#829BFF',
    lavenderWhite: '#F9F7FF',
    softLavender: '#F0ECFF',
    iceBlue: '#E9F0FF',
    palePurple: '#E6DCFF',
    cyanBlue: '#73C7FF',
    goldenYellow: '#FFC95C',
    primaryDark: '#14132F',
    secondaryDark: '#656783',
    mutedLight: '#C6C4DF',
    violetText: '#6735E8',
  },
  gradientText: 'linear-gradient(90deg, #A56AFF, #6338FF, #7AABFF)',
};

export const DEFAULT_STATS = [
  { label: 'Active Users', value: '10K+' },
  { label: 'Opportunities', value: '3K+' },
  { label: 'Projects Posted', value: '500+' },
  { label: 'User Rating', value: '4.8/5' },
];

export const DEFAULT_PACKAGES = [
  { id: '1', name: 'Starter', slug: 'starter', description: 'Great for trying out your first unlock', priceInr: 99, credits: 100, isPopular: false, isActive: true, sortOrder: 1 },
  { id: '2', name: 'Basic', slug: 'basic', description: 'Ideal for active job seekers', priceInr: 199, credits: 250, isPopular: false, isActive: true, sortOrder: 2 },
  { id: '3', name: 'Standard', slug: 'standard', description: 'Best value for freelancers & professionals', priceInr: 499, credits: 700, isPopular: true, isActive: true, sortOrder: 3 },
  { id: '4', name: 'Premium', slug: 'premium', description: 'Maximum credits for agencies & power users', priceInr: 999, credits: 1600, isPopular: false, isActive: true, sortOrder: 4 },
];

export const DEFAULT_TESTIMONIALS = [
  {
    id: '1',
    name: 'Rohit Sharma',
    role: 'Freelancer',
    rating: 5,
    quote: 'Workszy helped me find amazing projects and grow my freelance career. The platform is super easy to use!',
  },
  {
    id: '2',
    name: 'Sneha Verma',
    role: 'Developer',
    rating: 5,
    quote: 'A great platform for job seekers. I found my dream job here!',
  },
  {
    id: '3',
    name: 'Aman Gupta',
    role: 'Designer',
    rating: 5,
    quote: 'Smooth experience and excellent support. Highly recommended!',
  },
];

export const DEFAULT_FAQS = [
  {
    question: 'How does the credit system work on Workszy?',
    answer: 'Browsing all jobs, freelance projects, and internships is 100% free. When you find an opportunity you want to apply to directly, you spend a small number of wallet credits to unlock verified client email, phone/WhatsApp, and direct application links.',
  },
  {
    question: 'Will I ever be charged twice for the same opportunity?',
    answer: 'Never. Once you unlock an opportunity, it is permanently saved in your My Unlocked Opportunities dashboard and you can view its contact details anytime without another deduction.',
  },
  {
    question: 'How can I purchase credits?',
    answer: 'You can purchase prepaid credit packages securely using Razorpay (UPI, Cards, NetBanking, Wallets) from your User Dashboard.',
  },
  {
    question: 'Are the job and freelance listings verified?',
    answer: 'Yes, every opportunity is reviewed and published by our admin team with verified client contact details and clear deadlines.',
  },
];
