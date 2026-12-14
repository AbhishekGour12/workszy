'use strict';
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    // Check if roles already seeded
    const [existingRoles] = await queryInterface.sequelize.query(
      `SELECT id FROM roles LIMIT 1;`
    );
    if (existingRoles.length > 0) {
      return;
    }

    const roleUserId = uuidv4();
    const roleAdminId = uuidv4();
    const roleSuperAdminId = uuidv4();

    await queryInterface.bulkInsert('roles', [
      { id: roleUserId, name: 'USER', description: 'Standard marketplace user', created_at: now, updated_at: now },
      { id: roleAdminId, name: 'ADMIN', description: 'Platform administrator', created_at: now, updated_at: now },
      { id: roleSuperAdminId, name: 'SUPER_ADMIN', description: 'Super administrator with full access', created_at: now, updated_at: now },
    ]);

    const adminId = uuidv4();
    const userId = uuidv4();
    const adminHash = await bcrypt.hash('Admin@123', 10);
    const userHash = await bcrypt.hash('User@123', 10);

    await queryInterface.bulkInsert('users', [
      {
        id: adminId,
        role_id: roleSuperAdminId,
        email: 'admin@workora.in',
        password_hash: adminHash,
        is_verified: true,
        status: 'ACTIVE',
        created_at: now,
        updated_at: now,
      },
      {
        id: userId,
        role_id: roleUserId,
        email: 'rohit@workora.in',
        password_hash: userHash,
        is_verified: true,
        status: 'ACTIVE',
        created_at: now,
        updated_at: now,
      },
    ]);

    await queryInterface.bulkInsert('user_profiles', [
      {
        id: uuidv4(),
        user_id: adminId,
        full_name: 'Workora Super Admin',
        phone: '+91 9876543210',
        skills: ['Management', 'Operations'],
        location: 'Indore, MP, India',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        user_id: userId,
        full_name: 'Rohit Sharma',
        phone: '+91 9123456780',
        skills: ['React', 'Next.js', 'TypeScript', 'Node.js'],
        portfolio_url: 'https://rohitsharma.dev',
        linkedin_url: 'https://linkedin.com/in/rohitsharma',
        location: 'Indore, India',
        bio: 'Full-stack developer & freelancer building modern web applications.',
        created_at: now,
        updated_at: now,
      },
    ]);

    const adminWalletId = uuidv4();
    const userWalletId = uuidv4();
    await queryInterface.bulkInsert('wallets', [
      { id: adminWalletId, user_id: adminId, balance: 1000, total_purchased: 1000, total_spent: 0, created_at: now, updated_at: now },
      { id: userWalletId, user_id: userId, balance: 150, total_purchased: 150, total_spent: 0, created_at: now, updated_at: now },
    ]);

    await queryInterface.bulkInsert('wallet_transactions', [
      {
        id: uuidv4(),
        wallet_id: userWalletId,
        user_id: userId,
        type: 'ADMIN_ADJUSTMENT',
        direction: 'CREDIT',
        amount: 150,
        balance_after: 150,
        description: 'Welcome bonus credits',
        created_at: now,
        updated_at: now,
      },
    ]);

    // Categories
    const catWebId = uuidv4();
    const catDesignId = uuidv4();
    const catVideoId = uuidv4();
    const catBackendId = uuidv4();
    const catMobileId = uuidv4();
    const catMarketingId = uuidv4();

    await queryInterface.bulkInsert('opportunity_categories', [
      { id: catWebId, name: 'Web Development', slug: 'web-development', description: 'Frontend, backend, and full-stack web roles', icon: 'Code2', is_active: true, created_at: now, updated_at: now },
      { id: catDesignId, name: 'UI/UX & Design', slug: 'ui-ux-design', description: 'Product design, branding, and graphic design', icon: 'Palette', is_active: true, created_at: now, updated_at: now },
      { id: catVideoId, name: 'Video & Media', slug: 'video-media', description: 'Promotional videos, motion graphics, and editing', icon: 'Video', is_active: true, created_at: now, updated_at: now },
      { id: catBackendId, name: 'Backend & Cloud', slug: 'backend-cloud', description: 'APIs, microservices, and DevOps', icon: 'Server', is_active: true, created_at: now, updated_at: now },
      { id: catMobileId, name: 'Mobile Development', slug: 'mobile-development', description: 'React Native, Flutter, iOS & Android', icon: 'Smartphone', is_active: true, created_at: now, updated_at: now },
      { id: catMarketingId, name: 'Digital Marketing', slug: 'digital-marketing', description: 'SEO, performance marketing, and growth', icon: 'TrendingUp', is_active: true, created_at: now, updated_at: now },
    ]);

    // Skills
    const skillIds = {
      react: uuidv4(),
      nextjs: uuidv4(),
      typescript: uuidv4(),
      nodejs: uuidv4(),
      postgresql: uuidv4(),
      tailwind: uuidv4(),
      figma: uuidv4(),
      uiux: uuidv4(),
      video: uuidv4(),
      branding: uuidv4(),
      python: uuidv4(),
      aws: uuidv4(),
    };

    await queryInterface.bulkInsert('skills', [
      { id: skillIds.react, name: 'React', slug: 'react', created_at: now, updated_at: now },
      { id: skillIds.nextjs, name: 'Next.js', slug: 'nextjs', created_at: now, updated_at: now },
      { id: skillIds.typescript, name: 'TypeScript', slug: 'typescript', created_at: now, updated_at: now },
      { id: skillIds.nodejs, name: 'Node.js', slug: 'nodejs', created_at: now, updated_at: now },
      { id: skillIds.postgresql, name: 'PostgreSQL', slug: 'postgresql', created_at: now, updated_at: now },
      { id: skillIds.tailwind, name: 'Tailwind CSS', slug: 'tailwind-css', created_at: now, updated_at: now },
      { id: skillIds.figma, name: 'Figma', slug: 'figma', created_at: now, updated_at: now },
      { id: skillIds.uiux, name: 'UI/UX Design', slug: 'ui-ux-design', created_at: now, updated_at: now },
      { id: skillIds.video, name: 'Video Editing', slug: 'video-editing', created_at: now, updated_at: now },
      { id: skillIds.branding, name: 'Logo & Branding', slug: 'logo-branding', created_at: now, updated_at: now },
      { id: skillIds.python, name: 'Python', slug: 'python', created_at: now, updated_at: now },
      { id: skillIds.aws, name: 'AWS', slug: 'aws', created_at: now, updated_at: now },
    ]);

    // Credit Packages
    await queryInterface.bulkInsert('credit_packages', [
      { id: uuidv4(), name: 'Starter', slug: 'starter', description: 'Great for trying out your first unlock', price_inr: 99, credits: 100, is_popular: false, is_active: true, sort_order: 1, created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Basic', slug: 'basic', description: 'Ideal for active job seekers', price_inr: 199, credits: 250, is_popular: false, is_active: true, sort_order: 2, created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Standard', slug: 'standard', description: 'Best value for freelancers & professionals', price_inr: 499, credits: 700, is_popular: true, is_active: true, sort_order: 3, created_at: now, updated_at: now },
      { id: uuidv4(), name: 'Premium', slug: 'premium', description: 'Maximum credits for agencies & power users', price_inr: 999, credits: 1600, is_popular: false, is_active: true, sort_order: 4, created_at: now, updated_at: now },
    ]);

    // Opportunities (matching exact reference UI + extra items for all filters)
    const opp1 = uuidv4();
    const opp2 = uuidv4();
    const opp3 = uuidv4();
    const opp4 = uuidv4();
    const opp5 = uuidv4();
    const opp6 = uuidv4();
    const opp7 = uuidv4();
    const opp8 = uuidv4();

    await queryInterface.bulkInsert('opportunities', [
      {
        id: opp1,
        category_id: catWebId,
        created_by_id: adminId,
        title: 'Frontend Developer',
        slug: 'frontend-developer-technova-solutions',
        opportunity_type: 'JOB',
        employment_type: 'Full-Time',
        short_description: 'Build high-performance SaaS interfaces using React, Next.js, TypeScript, and Tailwind CSS.',
        description: 'TechNova Solutions is looking for a skilled Frontend Developer to craft modern, responsive web applications for our global SaaS clients. You will collaborate directly with product designers and backend engineers.',
        responsibilities: '- Build reusable UI components with React and Next.js\n- Optimize Core Web Vitals and accessibility\n- Integrate REST APIs cleanly with proper loading and error states',
        requirements: '- 2–5 years of experience with React and TypeScript\n- Strong command of Tailwind CSS and responsive layouts\n- Experience with Git and modern CI/CD workflows',
        experience_level: '2–5 Yrs Exp',
        compensation_text: '₹8 – ₹14 LPA',
        location: 'Indore, India',
        work_mode: 'REMOTE',
        openings_count: 2,
        deadline: new Date('2026-12-20T23:59:59Z'),
        public_company_name: 'TechNova Solutions',
        private_client_name: 'TechNova Solutions Pvt. Ltd.',
        private_contact_person: 'Ananya Verma (Talent Lead)',
        private_email: 'careers@technovasolutions.in',
        private_phone: '+91 98260 11223',
        private_whatsapp: '+91 98260 11223',
        private_application_url: 'https://technovasolutions.in/careers/frontend-developer',
        private_instructions: 'Mention Workora-FE2026 in the subject line and attach your GitHub/Portfolio link.',
        unlock_cost: 10,
        is_featured: true,
        status: 'PUBLISHED',
        unlocks_count: 42,
        views_count: 310,
        created_at: now,
        updated_at: now,
      },
      {
        id: opp2,
        category_id: catBackendId,
        created_by_id: adminId,
        title: 'Node.js Developer',
        slug: 'nodejs-developer-digitalx',
        opportunity_type: 'JOB',
        employment_type: 'Contract',
        short_description: 'Design scalable Express.js microservices and PostgreSQL databases for fintech APIs.',
        description: 'DigitalX is hiring a Node.js Backend Developer on a 6-month extendable contract to architect secure payment and analytics APIs.',
        responsibilities: '- Develop RESTful APIs in Node.js and Express\n- Write optimized PostgreSQL queries and Sequelize migrations\n- Implement JWT auth and webhook verification',
        requirements: '- 1–3 years of Node.js & PostgreSQL experience\n- Solid understanding of REST security and caching',
        experience_level: '1–3 Yrs Exp',
        compensation_text: '₹70,000 – ₹95,000 / mo',
        location: 'Remote',
        work_mode: 'REMOTE',
        openings_count: 1,
        deadline: new Date('2026-12-18T23:59:59Z'),
        public_company_name: 'DigitalX',
        private_client_name: 'DigitalX Labs',
        private_contact_person: 'Karan Mehta',
        private_email: 'karan@digitalxlabs.io',
        private_phone: '+91 99887 76655',
        private_whatsapp: '+91 99887 76655',
        private_application_url: 'https://digitalxlabs.io/apply/nodejs-contract',
        private_instructions: 'Send 2 backend architecture samples or GitHub repos.',
        unlock_cost: 12,
        is_featured: true,
        status: 'PUBLISHED',
        unlocks_count: 29,
        views_count: 245,
        created_at: now,
        updated_at: now,
      },
      {
        id: opp3,
        category_id: catDesignId,
        created_by_id: adminId,
        title: 'UI/UX Designer',
        slug: 'ui-ux-designer-astra-creative',
        opportunity_type: 'JOB',
        employment_type: 'Part-Time',
        short_description: 'Create clean SaaS dashboards, design systems, and interactive Figma prototypes.',
        description: 'Astra Creative is seeking a Part-Time UI/UX Designer to collaborate on modern B2B web apps and mobile interfaces.',
        responsibilities: '- Design wireframes, high-fidelity mockups, and component libraries in Figma\n- Conduct usability reviews and iterate based on feedback',
        requirements: '- 1–3 years of UI/UX design experience\n- Strong Figma portfolio demonstrating SaaS or marketplace products',
        experience_level: '1–3 Yrs Exp',
        compensation_text: '₹35,000 – ₹50,000 / mo',
        location: 'Indore, India',
        work_mode: 'HYBRID',
        openings_count: 1,
        deadline: new Date('2026-12-22T23:59:59Z'),
        public_company_name: 'Astra Creative',
        private_client_name: 'Astra Creative Studio',
        private_contact_person: 'Priya Nair',
        private_email: 'design@astracreative.co',
        private_phone: '+91 97555 44332',
        private_whatsapp: '+91 97555 44332',
        private_application_url: 'https://astracreative.co/jobs/uiux',
        private_instructions: 'Include your Dribbble or Behance portfolio link.',
        unlock_cost: 8,
        is_featured: false,
        status: 'PUBLISHED',
        unlocks_count: 19,
        views_count: 180,
        created_at: now,
        updated_at: now,
      },
      {
        id: opp4,
        category_id: catWebId,
        created_by_id: adminId,
        title: 'Build a Business Website',
        slug: 'build-a-business-website',
        opportunity_type: 'FREELANCE',
        employment_type: 'Fixed Project',
        short_description: 'Modern, responsive website with admin panel.',
        description: 'We need an experienced freelancer to build a fast, SEO-optimized business website with a custom admin panel for managing services, blog posts, and contact inquiries.',
        responsibilities: '- Design and develop 6 responsive pages\n- Build a simple admin CMS panel\n- Deploy to Vercel/VPS with SSL',
        requirements: '- Proven Next.js or React portfolio\n- Ability to deliver within 3 weeks',
        experience_level: '2+ Yrs Exp',
        compensation_text: '₹45,000 – ₹65,000',
        location: 'Remote',
        work_mode: 'REMOTE',
        openings_count: 1,
        deadline: new Date('2026-12-28T23:59:59Z'),
        public_company_name: 'FinEdge Advisory',
        private_client_name: 'FinEdge Advisory LLP',
        private_contact_person: 'Siddharth Jain',
        private_email: 'siddharth@finedge.in',
        private_phone: '+91 98111 22334',
        private_whatsapp: '+91 98111 22334',
        private_application_url: 'https://finedge.in/rfp/website',
        private_instructions: 'Message on WhatsApp with 3 live business website links and your timeline.',
        unlock_cost: 15,
        is_featured: true,
        status: 'PUBLISHED',
        unlocks_count: 51,
        views_count: 420,
        created_at: now,
        updated_at: now,
      },
      {
        id: opp5,
        category_id: catVideoId,
        created_by_id: adminId,
        title: 'Create a Marketing Video',
        slug: 'create-a-marketing-video',
        opportunity_type: 'FREELANCE',
        employment_type: 'Fixed Project',
        short_description: 'Short promotional video (30–60 sec).',
        description: 'Looking for a motion graphics / video editor to create a crisp 45-second SaaS product launch video with kinetic typography and background music.',
        responsibilities: '- Storyboard and edit a 30–60s promo video\n- Provide 16:9 and 9:16 social cuts',
        requirements: '- Experience in After Effects / Premiere Pro\n- SaaS explainer samples preferred',
        experience_level: '1+ Yr Exp',
        compensation_text: '₹15,000 – ₹25,000',
        location: 'Remote',
        work_mode: 'REMOTE',
        openings_count: 1,
        deadline: new Date('2026-12-25T23:59:59Z'),
        public_company_name: 'CloudPulse',
        private_client_name: 'CloudPulse Technologies',
        private_contact_person: 'Neha Kapoor',
        private_email: 'neha@cloudpulse.app',
        private_phone: '+91 98990 55443',
        private_whatsapp: '+91 98990 55443',
        private_application_url: 'https://cloudpulse.app/freelance-video',
        private_instructions: 'Share your showreel link via email.',
        unlock_cost: 12,
        is_featured: true,
        status: 'PUBLISHED',
        unlocks_count: 34,
        views_count: 275,
        created_at: now,
        updated_at: now,
      },
      {
        id: opp6,
        category_id: catDesignId,
        created_by_id: adminId,
        title: 'Logo Design for EdTech Brand',
        slug: 'logo-design-for-edtech-brand',
        opportunity_type: 'PROJECT',
        employment_type: 'Fixed Project',
        short_description: 'Clean and modern logo design.',
        description: 'We are launching an EdTech platform for coding bootcamps and need a memorable, geometric logo mark, color palette, and brand guidelines.',
        responsibilities: '- Deliver 3 initial concepts\n- Provide vector source files (SVG, AI, PDF) and brand kit',
        requirements: '- Strong brand identity portfolio',
        experience_level: '1–3 Yrs Exp',
        compensation_text: '₹12,000 – ₹18,000',
        location: 'Remote',
        work_mode: 'REMOTE',
        openings_count: 1,
        deadline: new Date('2026-12-30T23:59:59Z'),
        public_company_name: 'LearnSpark',
        private_client_name: 'LearnSpark EdTech',
        private_contact_person: 'Vikram Joshi',
        private_email: 'vikram@learnspark.in',
        private_phone: '+91 98222 33445',
        private_whatsapp: '+91 98222 33445',
        private_application_url: 'https://learnspark.in/design-brief',
        private_instructions: 'Send 5 logo samples on WhatsApp or email.',
        unlock_cost: 10,
        is_featured: false,
        status: 'PUBLISHED',
        unlocks_count: 27,
        views_count: 210,
        created_at: now,
        updated_at: now,
      },
      {
        id: opp7,
        category_id: catWebId,
        created_by_id: adminId,
        title: 'Full-Stack React & Next.js Intern',
        slug: 'full-stack-react-nextjs-intern',
        opportunity_type: 'INTERNSHIP',
        employment_type: 'Internship (6 Months)',
        short_description: 'Hands-on paid internship building real-world TypeScript & PostgreSQL features.',
        description: 'Join our product engineering team as a Full-Stack Intern. Great opportunity for final-year students or fresh graduates with strong React fundamentals.',
        responsibilities: '- Implement UI screens and API integrations\n- Write clean TypeScript and unit tests',
        requirements: '- Knowledge of React, Node.js, and SQL',
        experience_level: '0–1 Yr Exp',
        compensation_text: '₹18,000 / mo Stipend',
        location: 'Bengaluru, India',
        work_mode: 'HYBRID',
        openings_count: 3,
        deadline: new Date('2026-12-29T23:59:59Z'),
        public_company_name: 'StackMint Labs',
        private_client_name: 'StackMint Labs Pvt. Ltd.',
        private_contact_person: 'Ritu Sharma',
        private_email: 'internships@stackmint.dev',
        private_phone: '+91 99001 12233',
        private_whatsapp: '+91 99001 12233',
        private_application_url: 'https://stackmint.dev/internships',
        private_instructions: 'Apply with your resume and 2 live project links.',
        unlock_cost: 5,
        is_featured: false,
        status: 'PUBLISHED',
        unlocks_count: 63,
        views_count: 520,
        created_at: now,
        updated_at: now,
      },
      {
        id: opp8,
        category_id: catBackendId,
        created_by_id: adminId,
        title: 'Remote Cloud & DevOps Engineer',
        slug: 'remote-cloud-devops-engineer',
        opportunity_type: 'REMOTE',
        employment_type: 'Full-Time',
        short_description: 'Manage AWS infrastructure, Docker containers, and CI/CD pipelines for a remote-first team.',
        description: 'We are a 100% remote SaaS company seeking a DevOps Engineer to scale our AWS ECS/RDS infrastructure and automate deployments.',
        responsibilities: '- Manage AWS, Terraform, and GitHub Actions\n- Monitor uptime, logs, and database backups',
        requirements: '- 2+ years with AWS, Docker, and Linux',
        experience_level: '2–4 Yrs Exp',
        compensation_text: '₹14 – ₹20 LPA',
        location: 'Worldwide Remote',
        work_mode: 'REMOTE',
        openings_count: 1,
        deadline: new Date('2027-01-10T23:59:59Z'),
        public_company_name: 'ScaleGrid IO',
        private_client_name: 'ScaleGrid Systems',
        private_contact_person: 'Arjun Malhotra',
        private_email: 'jobs@scalegrid.io',
        private_phone: '+91 98450 66778',
        private_whatsapp: '+91 98450 66778',
        private_application_url: 'https://scalegrid.io/careers/devops',
        private_instructions: 'Include your AWS certifications or Terraform repo if public.',
        unlock_cost: 25,
        is_featured: true,
        status: 'PUBLISHED',
        unlocks_count: 18,
        views_count: 195,
        created_at: now,
        updated_at: now,
      },
    ]);

    // Opportunity Skills
    await queryInterface.bulkInsert('opportunity_skills', [
      { id: uuidv4(), opportunity_id: opp1, skill_id: skillIds.react, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp1, skill_id: skillIds.nextjs, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp1, skill_id: skillIds.typescript, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp1, skill_id: skillIds.tailwind, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp2, skill_id: skillIds.nodejs, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp2, skill_id: skillIds.postgresql, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp3, skill_id: skillIds.figma, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp3, skill_id: skillIds.uiux, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp4, skill_id: skillIds.nextjs, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp4, skill_id: skillIds.tailwind, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp5, skill_id: skillIds.video, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp6, skill_id: skillIds.branding, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp7, skill_id: skillIds.react, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp7, skill_id: skillIds.typescript, created_at: now, updated_at: now },
      { id: uuidv4(), opportunity_id: opp8, skill_id: skillIds.aws, created_at: now, updated_at: now },
    ]);

    // Website Settings (Testimonials, FAQs, SEO, Stats)
    await queryInterface.bulkInsert('website_settings', [
      {
        id: uuidv4(),
        key: 'site_general',
        value: JSON.stringify({
          brandName: 'Workszy',
          tagline: 'Opportunities Within Reach.',
          contactEmail: 'workszy.official@gmail.com',
          location: 'Indore, MP, India',
          heroStats: [
            { label: 'Active Users', value: '10K+' },
            { label: 'Opportunities', value: '3K+' },
            { label: 'Projects Posted', value: '500+' },
            { label: 'User Rating', value: '4.8/5' },
          ],
        }),
        description: 'General site configuration and hero stats',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        key: 'testimonials',
        value: JSON.stringify([
          {
            id: '1',
            name: 'Rohit Sharma',
            role: 'Freelancer',
            rating: 5,
            quote: 'Workszy helped me find amazing projects and grow my freelance career. The platform is super easy to use!',
          },
          {
            id: '2',
            name: 'Ananya Verma',
            role: 'Frontend Developer',
            rating: 5,
            quote: 'Direct client contacts saved me weeks of cold applying. I landed a remote React role in just 5 days!',
          },
          {
            id: '3',
            name: 'Karan Patel',
            role: 'UI/UX Designer',
            rating: 5,
            quote: 'The credit system keeps spam away, so clients actually reply when you reach out. Totally worth it.',
          },
        ]),
        description: 'Homepage testimonials',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        key: 'faqs',
        value: JSON.stringify([
          {
            question: 'How does the credit system work on Workszy?',
            answer: 'Browsing all jobs, freelance projects, and internships is 100% free. When you find an opportunity you want to apply to directly, you spend a small number of wallet credits to unlock the verified client email, phone/WhatsApp, and direct application link.',
          },
          {
            question: 'Will I ever be charged twice for the same opportunity?',
            answer: 'Never. Once you unlock an opportunity, it is permanently saved in your "My Unlocked Opportunities" dashboard and you can view the contact details anytime without any extra deduction.',
          },
          {
            question: 'How can I purchase credits?',
            answer: 'You can purchase prepaid credit packages securely using Razorpay (UPI, Cards, NetBanking, Wallets) from your User Dashboard.',
          },
          {
            question: 'Are the job and freelance listings verified?',
            answer: 'Yes, every opportunity is reviewed and published by our admin team with verified client contact details and clear deadlines.',
          },
        ]),
        description: 'Frequently asked questions',
        created_at: now,
        updated_at: now,
      },
      {
        id: uuidv4(),
        key: 'seo_settings',
        value: JSON.stringify({
          metaTitle: 'Workszy — Find Jobs, Freelance Projects & Grow Your Career',
          metaDescription: 'Discover verified job openings, freelance projects, internships, and remote opportunities all in one place.',
          keywords: 'jobs, freelancing, internships, remote work, projects, india',
        }),
        description: 'Global SEO metadata',
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('website_settings', null, {});
    await queryInterface.bulkDelete('opportunity_skills', null, {});
    await queryInterface.bulkDelete('opportunities', null, {});
    await queryInterface.bulkDelete('credit_packages', null, {});
    await queryInterface.bulkDelete('skills', null, {});
    await queryInterface.bulkDelete('opportunity_categories', null, {});
    await queryInterface.bulkDelete('wallet_transactions', null, {});
    await queryInterface.bulkDelete('wallets', null, {});
    await queryInterface.bulkDelete('user_profiles', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('roles', null, {});
  },
};
