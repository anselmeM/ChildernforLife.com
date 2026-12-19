import childrenGifts from '../assets/children_gifts.jpg';
import communityCare from '../assets/community_care.jpg';
import girlsGifts from '../assets/girls_gifts.jpg';
import childrenExchange from '../assets/children_exchange.jpg';
import boyGift from '../assets/boy_gift.jpg';
import communityGroup from '../assets/community_group.jpg';
import giftBox from '../assets/gift_box.jpg';
import childrenBags from '../assets/children_bags.jpg';
import childBackpack from '../assets/child_backpack.jpg';
import childrenJoy from '../assets/children_joy.jpg';
import groupCelebration from '../assets/group_celebration.jpg';

// Display copy is translation keys (see src/i18n/translations.js):
// nameKey/subtitleKey per country, tabKey/titleKey/descKey per solution,
// textKey/nameKey per testimonial voice. Stats and images stay literal.
const countryData = {
  benin: {
    nameKey: 'countries.beninName',
    subtitleKey: 'countries.beninSubtitle',
    stats: { partners: '15', volunteers: '35', trained: '18', lives: '11,820' },
    solutions: [
      { tabKey: 'countries.beninSolution1Tab', titleKey: 'countries.beninSolution1Title', descKey: 'countries.beninSolution1Desc' },
      { tabKey: 'countries.beninSolution2Tab', titleKey: 'countries.beninSolution2Title', descKey: 'countries.beninSolution2Desc' },
      { tabKey: 'countries.beninSolution3Tab', titleKey: 'countries.beninSolution3Title', descKey: 'countries.beninSolution3Desc' },
    ],
    voices: [
      { textKey: 'countries.beninVoice1Text', nameKey: 'countries.beninVoice1Name' },
      { textKey: 'countries.beninVoice2Text', nameKey: 'countries.beninVoice2Name' },
    ],
    bg: childrenGifts,
  },
  cameroon: {
    nameKey: 'countries.cameroonName',
    subtitleKey: 'countries.cameroonSubtitle',
    stats: { partners: '22', volunteers: '48', trained: '32', lives: '24,500' },
    solutions: [
      { tabKey: 'countries.cameroonSolution1Tab', titleKey: 'countries.cameroonSolution1Title', descKey: 'countries.cameroonSolution1Desc' },
      { tabKey: 'countries.cameroonSolution2Tab', titleKey: 'countries.cameroonSolution2Title', descKey: 'countries.cameroonSolution2Desc' },
      { tabKey: 'countries.cameroonSolution3Tab', titleKey: 'countries.cameroonSolution3Title', descKey: 'countries.cameroonSolution3Desc' },
    ],
    voices: [
      { textKey: 'countries.cameroonVoice1Text', nameKey: 'countries.cameroonVoice1Name' },
      { textKey: 'countries.cameroonVoice2Text', nameKey: 'countries.cameroonVoice2Name' },
    ],
    bg: communityCare,
  },
  congo: {
    nameKey: 'countries.congoName',
    subtitleKey: 'countries.congoSubtitle',
    stats: { partners: '18', volunteers: '29', trained: '12', lives: '38,900' },
    solutions: [
      { tabKey: 'countries.congoSolution1Tab', titleKey: 'countries.congoSolution1Title', descKey: 'countries.congoSolution1Desc' },
      { tabKey: 'countries.congoSolution2Tab', titleKey: 'countries.congoSolution2Title', descKey: 'countries.congoSolution2Desc' },
      { tabKey: 'countries.congoSolution3Tab', titleKey: 'countries.congoSolution3Title', descKey: 'countries.congoSolution3Desc' },
    ],
    voices: [
      { textKey: 'countries.congoVoice1Text', nameKey: 'countries.congoVoice1Name' },
      { textKey: 'countries.congoVoice2Text', nameKey: 'countries.congoVoice2Name' },
    ],
    bg: girlsGifts,
  },
  ethiopia: {
    nameKey: 'countries.ethiopiaName',
    subtitleKey: 'countries.ethiopiaSubtitle',
    stats: { partners: '26', volunteers: '52', trained: '41', lives: '43,100' },
    solutions: [
      { tabKey: 'countries.ethiopiaSolution1Tab', titleKey: 'countries.ethiopiaSolution1Title', descKey: 'countries.ethiopiaSolution1Desc' },
      { tabKey: 'countries.ethiopiaSolution2Tab', titleKey: 'countries.ethiopiaSolution2Title', descKey: 'countries.ethiopiaSolution2Desc' },
      { tabKey: 'countries.ethiopiaSolution3Tab', titleKey: 'countries.ethiopiaSolution3Title', descKey: 'countries.ethiopiaSolution3Desc' },
    ],
    voices: [
      { textKey: 'countries.ethiopiaVoice1Text', nameKey: 'countries.ethiopiaVoice1Name' },
      { textKey: 'countries.ethiopiaVoice2Text', nameKey: 'countries.ethiopiaVoice2Name' },
    ],
    bg: childrenExchange,
  },
  nigeria: {
    nameKey: 'countries.nigeriaName',
    subtitleKey: 'countries.nigeriaSubtitle',
    stats: { partners: '31', volunteers: '64', trained: '55', lives: '62,400' },
    solutions: [
      { tabKey: 'countries.nigeriaSolution1Tab', titleKey: 'countries.nigeriaSolution1Title', descKey: 'countries.nigeriaSolution1Desc' },
      { tabKey: 'countries.nigeriaSolution2Tab', titleKey: 'countries.nigeriaSolution2Title', descKey: 'countries.nigeriaSolution2Desc' },
      { tabKey: 'countries.nigeriaSolution3Tab', titleKey: 'countries.nigeriaSolution3Title', descKey: 'countries.nigeriaSolution3Desc' },
    ],
    voices: [
      { textKey: 'countries.nigeriaVoice1Text', nameKey: 'countries.nigeriaVoice1Name' },
      { textKey: 'countries.nigeriaVoice2Text', nameKey: 'countries.nigeriaVoice2Name' },
    ],
    bg: boyGift,
  },
  tanzania: {
    nameKey: 'countries.tanzaniaName',
    subtitleKey: 'countries.tanzaniaSubtitle',
    stats: { partners: '35', volunteers: '78', trained: '62', lives: '74,200' },
    solutions: [
      { tabKey: 'countries.tanzaniaSolution1Tab', titleKey: 'countries.tanzaniaSolution1Title', descKey: 'countries.tanzaniaSolution1Desc', img: giftBox },
      { tabKey: 'countries.tanzaniaSolution2Tab', titleKey: 'countries.tanzaniaSolution2Title', descKey: 'countries.tanzaniaSolution2Desc', img: childrenBags },
      { tabKey: 'countries.tanzaniaSolution3Tab', titleKey: 'countries.tanzaniaSolution3Title', descKey: 'countries.tanzaniaSolution3Desc', img: childBackpack },
      { tabKey: 'countries.tanzaniaSolution4Tab', titleKey: 'countries.tanzaniaSolution4Title', descKey: 'countries.tanzaniaSolution4Desc', img: childrenJoy },
      { tabKey: 'countries.tanzaniaSolution5Tab', titleKey: 'countries.tanzaniaSolution5Title', descKey: 'countries.tanzaniaSolution5Desc', img: groupCelebration },
    ],
    voices: [
      { textKey: 'countries.tanzaniaVoice1Text', nameKey: 'countries.tanzaniaVoice1Name' },
      { textKey: 'countries.tanzaniaVoice2Text', nameKey: 'countries.tanzaniaVoice2Name' },
    ],
    bg: communityGroup,
  },
};

export function getCountry(slug) {
  return countryData[slug] || countryData.benin;
}

export default countryData;
