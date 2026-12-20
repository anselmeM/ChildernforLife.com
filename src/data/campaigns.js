import communityGroup from '../assets/community_group.jpg';
import volunteerWater from '../assets/volunteer_water.jpg';
import girlsGifts from '../assets/girls_gifts.jpg';
import communityGroupCard from '../assets/community_group.card.webp';
import volunteerWaterCard from '../assets/volunteer_water.card.webp';
import girlsGiftsCard from '../assets/girls_gifts.card.webp';

// Fundraising priorities. Progress totals were removed until verified
// fundraising data is available; display strings are translation keys
// (see src/i18n/translations.js).
export const campaigns = [
  {
    slug: 'solar-powered-futures',
    nameKey: 'campaigns.solarName',
    taglineKey: 'campaigns.solarTagline',
    img: communityGroup,
    imgCard: communityGroupCard,
  },
  {
    slug: 'clean-water-schools',
    nameKey: 'campaigns.waterName',
    taglineKey: 'campaigns.waterTagline',
    img: volunteerWater,
    imgCard: volunteerWaterCard,
  },
  {
    slug: 'girls-stem-scholarships',
    nameKey: 'campaigns.stemName',
    taglineKey: 'campaigns.stemTagline',
    img: girlsGifts,
    imgCard: girlsGiftsCard,
  },
];

export const campaignBySlug = (slug) => campaigns.find((c) => c.slug === slug);
