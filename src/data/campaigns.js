import communityGroup from '../assets/community_group.jpg';
import volunteerWater from '../assets/volunteer_water.jpg';
import girlsGifts from '../assets/girls_gifts.jpg';
import communityGroupCard from '../assets/community_group.card.webp';
import volunteerWaterCard from '../assets/volunteer_water.card.webp';
import girlsGiftsCard from '../assets/girls_gifts.card.webp';
import { campaigns as campaignCatalogue } from '../../shared/catalogues.js';

// Client-side presentation join: campaign identity and copy keys come from the
// shared catalogue; only the image assets live here because they are Vite-only.
const campaignAssets = {
  'solar-powered-futures': { img: communityGroup, imgCard: communityGroupCard },
  'clean-water-schools': { img: volunteerWater, imgCard: volunteerWaterCard },
  'girls-stem-scholarships': { img: girlsGifts, imgCard: girlsGiftsCard },
};

export const campaigns = campaignCatalogue.map((campaign) => ({
  ...campaign,
  ...campaignAssets[campaign.slug],
}));

export const campaignBySlug = (slug) => campaigns.find((campaign) => campaign.slug === slug);
