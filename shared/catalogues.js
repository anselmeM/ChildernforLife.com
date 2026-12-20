// Canonical domain catalogues shared by the browser modules and the serverless
// endpoints. This module is deliberately pure ESM: no React, no Vite asset
// imports, no environment access, no formatted labels, and no prose errors.

export const TZS_PER_USD = 2500;
export const DONATION_CURRENCY = 'usd';

export const MIN_DONATION_USD = 1;
export const MAX_DONATION_USD = 100_000;
export const MIN_DONATION_TZS = MIN_DONATION_USD * TZS_PER_USD;
export const MAX_DONATION_TZS = MAX_DONATION_USD * TZS_PER_USD;
export const MIN_AMOUNT_CENTS = MIN_DONATION_USD * 100;
export const MAX_AMOUNT_CENTS = MAX_DONATION_USD * 100;

export const giftFrequencies = ['monthly', 'one-off'];

export const VALIDATION_REASONS = Object.freeze({
  REQUIRED: 'required',
  INVALID_AMOUNT: 'invalid_amount',
  NOT_INTEGER: 'not_integer',
  BELOW_MINIMUM: 'below_minimum',
  ABOVE_MAXIMUM: 'above_maximum',
  UNKNOWN_TIER: 'unknown_tier',
  INVALID_FREQUENCY: 'invalid_frequency',
  UNKNOWN_CAMPAIGN: 'unknown_campaign',
  UNKNOWN_DESIGNATION: 'unknown_designation',
});

// A DonationTier stores one canonical numeric TZS price. Display labels such
// as "TZS 250,000" and "US$100 approx." are projections owned by the UI.
export const donationTiers = [
  {
    id: 'starter',
    name: 'Starter Support',
    valueTzs: 250000,
    focus: 'Hygiene & basic learning needs',
    desc: 'Hygiene supplies (soap, detergents, sanitary pads), safe water refills/filters (where needed), and basic learning materials (exercise books, pens).',
  },
  {
    id: 'core',
    name: 'Core Care',
    valueTzs: 500000,
    focus: 'Food top-up & hygiene & minor fixes',
    desc: 'Food top-up (staples/proteins), hygiene & cleaning supplies, and minor facility maintenance (locks, lighting, small repairs).',
  },
  {
    id: 'foundation',
    name: 'Strong Foundation',
    valueTzs: 1000000,
    focus: 'Integrated child wellbeing support',
    desc: 'Food & hygiene, basic health support (clinic visits/essential items where appropriate), and education support (uniforms, supplies, transport/fees where applicable).',
  },
  {
    id: 'whole',
    name: 'Whole Home Sponsor',
    valueTzs: 2500000,
    focus: 'Full, tailored home plan',
    desc: 'A tailored package based on a joint plan across nutrition, health, education, protection & dignity, and basic improvements (water access, sleeping materials, safe spaces).',
  },
  {
    id: 'custom',
    name: 'Custom Donation',
    valueTzs: null,
    customAmount: true,
    focus: 'Custom amount donation',
    desc: 'Custom amount donation',
  },
];

export const fixedDonationTiers = donationTiers.filter((tier) => !tier.customAmount);

export const donationTierById = (id) => donationTiers.find((tier) => tier.id === id);

export function tzsToUsd(tzs) {
  return tzs / TZS_PER_USD;
}

// TZS is a zero-decimal currency, so every whole shilling converts cleanly to a
// whole number of US cents at this rate.
export function tzsToUsdCents(tzs) {
  return Math.round((tzs / TZS_PER_USD) * 100);
}

// Validates the raw string from the custom-amount <input type="number">.
// Returns { ok: true, tzs, amountInCents } or { ok: false, reason }.
export function validateCustomTzs(raw) {
  const text = String(raw ?? '').trim();

  if (!text) {
    return { ok: false, reason: VALIDATION_REASONS.REQUIRED };
  }

  const tzs = Number(text);

  if (!Number.isFinite(tzs)) {
    return { ok: false, reason: VALIDATION_REASONS.INVALID_AMOUNT };
  }
  if (!Number.isInteger(tzs)) {
    return { ok: false, reason: VALIDATION_REASONS.NOT_INTEGER };
  }
  if (tzs < MIN_DONATION_TZS) {
    return { ok: false, reason: VALIDATION_REASONS.BELOW_MINIMUM };
  }
  if (tzs > MAX_DONATION_TZS) {
    return { ok: false, reason: VALIDATION_REASONS.ABOVE_MAXIMUM };
  }

  return { ok: true, tzs, amountInCents: tzsToUsdCents(tzs) };
}

// Resolves a DonationTier id plus (for custom gifts) the raw TZS input into
// the amount to charge. Fixed tiers ignore customTzs.
export function quoteDonation({ tierId, customTzs } = {}) {
  const tier = donationTierById(tierId);
  if (!tier) {
    return { ok: false, reason: VALIDATION_REASONS.UNKNOWN_TIER };
  }

  if (tier.customAmount) {
    const custom = validateCustomTzs(customTzs);
    if (!custom.ok) return custom;
    return { ok: true, tier, tzs: custom.tzs, amountInCents: custom.amountInCents };
  }

  return {
    ok: true,
    tier,
    tzs: tier.valueTzs,
    amountInCents: tzsToUsdCents(tier.valueTzs),
  };
}

export const campaigns = [
  {
    slug: 'solar-powered-futures',
    nameKey: 'campaigns.solarName',
    taglineKey: 'campaigns.solarTagline',
  },
  {
    slug: 'clean-water-schools',
    nameKey: 'campaigns.waterName',
    taglineKey: 'campaigns.waterTagline',
  },
  {
    slug: 'girls-stem-scholarships',
    nameKey: 'campaigns.stemName',
    taglineKey: 'campaigns.stemTagline',
  },
];

export const campaignBySlug = (slug) => campaigns.find((campaign) => campaign.slug === slug);

export const designations = [
  { id: 'child-sponsorship', label: 'Child Sponsorship' },
  { id: 'class-sponsorship', label: 'Class Sponsorship (30 students)' },
];

export const designationById = (id) => designations.find((designation) => designation.id === id);

export const positions = [
  {
    id: 'senior-program-manager-wash',
    title: 'Senior Program Manager (WASH)',
    titleKey: 'careers.job1Title',
    typeKey: 'careers.job1Type',
    location: 'Dar es Salaam, Tanzania',
  },
  {
    id: 'monitoring-evaluation-specialist',
    title: 'Monitoring & Evaluation (M&E) Specialist',
    titleKey: 'careers.job2Title',
    typeKey: 'careers.job2Type',
    location: 'Addis Ababa, Ethiopia',
  },
  {
    id: 'communications-media-relations-officer',
    title: 'Communications & Media Relations Officer',
    titleKey: 'careers.job3Title',
    typeKey: 'careers.job3Type',
    location: 'Remote',
  },
  {
    id: 'general-application',
    title: 'General application',
    titleKey: 'career.generalApplication',
  },
];

export const openings = positions.filter((position) => position.typeKey);

export const positionById = (id) => positions.find((position) => position.id === id);

export const expertiseAreas = [
  { id: 'education-literacy', name: 'Education & Literacy', labelKey: 'volunteerForm.expertise1' },
  { id: 'healthcare-sanitation-wash', name: 'Healthcare & Sanitation (WASH)', labelKey: 'volunteerForm.expertise2' },
  { id: 'renewable-energy-technology', name: 'Renewable Energy & Technology', labelKey: 'volunteerForm.expertise3' },
  { id: 'sustainable-agriculture', name: 'Sustainable Agriculture', labelKey: 'volunteerForm.expertise4' },
  { id: 'other-administration', name: 'Other / Administration', labelKey: 'volunteerForm.expertise5' },
];

export const expertiseById = (id) => expertiseAreas.find((area) => area.id === id);
