import cleanEnergy from '../assets/clean_energy.jpg';
import cleanWater from '../assets/clean_water.jpg';
import ugirlsGraduation from '../assets/ugirls_graduation.jpg';
import cleanEnergyCard from '../assets/clean_energy.card.webp';
import cleanWaterCard from '../assets/clean_water.card.webp';
import ugirlsGraduationCard from '../assets/ugirls_graduation.card.webp';

// Fundraising campaigns. `goal` and `raised` are USD and are updated by the
// organization as donations come in (Stripe can sum by campaign metadata once
// live). Progress bars render on /campaigns and /campaigns/:slug. Display
// strings are translation keys (nameKey/taglineKey/bodyKeys — see
// src/i18n/translations.js). Add a new campaign by appending an entry here —
// no component changes needed.
export const campaigns = [
  {
    slug: 'solar-powered-futures',
    nameKey: 'campaigns.solarName',
    taglineKey: 'campaigns.solarTagline',
    goal: 40000,
    raised: 26500,
    img: cleanEnergy,
    imgCard: cleanEnergyCard,
    bodyKeys: ['campaigns.solarBody1', 'campaigns.solarBody2', 'campaigns.solarBody3'],
  },
  {
    slug: 'clean-water-schools',
    nameKey: 'campaigns.waterName',
    taglineKey: 'campaigns.waterTagline',
    goal: 25000,
    raised: 18200,
    img: cleanWater,
    imgCard: cleanWaterCard,
    bodyKeys: ['campaigns.waterBody1', 'campaigns.waterBody2', 'campaigns.waterBody3'],
  },
  {
    slug: 'girls-stem-scholarships',
    nameKey: 'campaigns.stemName',
    taglineKey: 'campaigns.stemTagline',
    goal: 60000,
    raised: 31750,
    img: ugirlsGraduation,
    imgCard: ugirlsGraduationCard,
    bodyKeys: ['campaigns.stemBody1', 'campaigns.stemBody2', 'campaigns.stemBody3'],
  },
];

export const campaignBySlug = (slug) => campaigns.find((c) => c.slug === slug);
