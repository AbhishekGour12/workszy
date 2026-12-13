/**
 * Strictly serializes an Opportunity for public or authenticated users.
 * Private contact details are NEVER included unless `isUnlocked === true`.
 */
const serializeOpportunity = (opportunity, options = {}) => {
  const { isUnlocked = false, isSaved = false, includePrivateForAdmin = false } = options;
  const plain = opportunity.toJSON ? opportunity.toJSON() : { ...opportunity };
  const isFreelanceProject = ['FREELANCE', 'PROJECT'].includes(plain.opportunityType);

  const publicData = {
    id: plain.id,
    categoryId: plain.categoryId,
    category: plain.category || null,
    skills: plain.skills || [],
    title: plain.title,
    slug: plain.slug,
    opportunityType: plain.opportunityType,
    employmentType: plain.employmentType,
    shortDescription: plain.shortDescription,
    description: plain.description,
    responsibilities: plain.responsibilities,
    requirements: plain.requirements,
    experienceLevel: plain.experienceLevel,
    compensationText: plain.compensationText,
    location: plain.location,
    workMode: plain.workMode,
    openingsCount: plain.openingsCount,
    deadline: plain.deadline,
    publicCompanyName: plain.publicCompanyName,
    companyLogoUrl: plain.companyLogoUrl,
    attachmentUrl: plain.attachmentUrl,
    // Credits only apply to Freelance / Project listings; Jobs are always free
    unlockCost: isFreelanceProject ? plain.unlockCost : 0,
    rating: plain.rating ?? 5,
    isFeatured: plain.isFeatured,
    status: plain.status,
    unlocksCount: plain.unlocksCount,
    viewsCount: plain.viewsCount,
    createdAt: plain.createdAt,
    updatedAt: plain.updatedAt,
    isUnlocked: isFreelanceProject ? isUnlocked : true,
    isSaved,
    // Jobs expose the company website / apply link directly; Freelance/Projects keep it private until unlocked
    publicApplicationUrl: !isFreelanceProject ? plain.privateApplicationUrl || null : null,
  };

  if (includePrivateForAdmin || (isFreelanceProject && isUnlocked)) {
    publicData.privateDetails = {
      clientName: plain.privateClientName,
      contactPerson: plain.privateContactPerson,
      email: plain.privateEmail,
      phone: plain.privatePhone,
      whatsapp: plain.privateWhatsapp,
      applicationUrl: plain.privateApplicationUrl,
      instructions: plain.privateInstructions,
    };
  } else {
    publicData.privateDetails = null;
  }

  return publicData;
};

module.exports = { serializeOpportunity };
