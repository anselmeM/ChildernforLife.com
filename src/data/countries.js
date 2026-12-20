import childrenGifts from '../assets/children_gifts.jpg';
import communityCare from '../assets/community_care.jpg';
import girlsGifts from '../assets/girls_gifts.jpg';
import childrenExchange from '../assets/children_exchange.jpg';
import boyGift from '../assets/boy_gift.jpg';
import communityGroup from '../assets/community_group.jpg';

// Country pages currently show verified basics only. Country-specific
// programme details, statistics and quotes were removed until the organisation
// supplies verified content for each country.
const countryData = {
  benin: { nameKey: 'countries.beninName', bg: childrenGifts },
  cameroon: { nameKey: 'countries.cameroonName', bg: communityCare },
  congo: { nameKey: 'countries.congoName', bg: girlsGifts },
  ethiopia: { nameKey: 'countries.ethiopiaName', bg: childrenExchange },
  nigeria: { nameKey: 'countries.nigeriaName', bg: boyGift },
  tanzania: { nameKey: 'countries.tanzaniaName', bg: communityGroup },
};

export function getCountry(slug) {
  return countryData[slug] || countryData.benin;
}

export default countryData;
