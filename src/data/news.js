import newsListeningFirst from '../assets/news_listening_first.jpg';
import newsYearInReview from '../assets/news_year_in_review.jpg';
import newsWorldCancerDay from '../assets/news_world_cancer_day.png';
// 640px WebP card variants (generated from the old-site photos)
import newsListeningFirstCard from '../assets/news_listening_first.card.webp';
import newsYearInReviewCard from '../assets/news_year_in_review.card.webp';

// News & updates, migrated from the previous site (childrenforlife.com).
// Long article bodies were removed until verified copy is supplied; each entry
// keeps its verified title, date, slug, image and short summary.
export const newsItems = [
  {
    slug: 'world-cancer-day-2026',
    title: 'World Cancer Day 2026',
    tag: 'Knowledge & Evidence',
    date: 'February 4, 2026',
    img: newsWorldCancerDay,
    excerpt:
      'Every story matters. Discover how prevention, early detection, and community support can change the cancer journey for children and families this World Cancer Day.',
  },
  {
    slug: 'a-year-in-review-2025',
    title: 'A Year in Review (2025)',
    tag: 'Knowledge & Evidence',
    date: 'January 1, 2026',
    img: newsYearInReview,
    imgCard: newsYearInReviewCard,
    excerpt:
      "A snapshot of Children for Life's 2025 impact, showing how practical support, data-driven action, and community partnerships helped protect children, strengthen families, and build foundations for sustainable change.",
  },
  {
    slug: 'listening-first-acting-next',
    title: 'Listening First, Acting Next',
    tag: 'Field Accountability',
    date: 'December 15, 2025',
    img: newsListeningFirst,
    imgCard: newsListeningFirstCard,
    excerpt:
      'CFL field visits to two orphanage centres in Dar es Salaam, Tanzania: assessing urgent needs, gathering baseline data, and informing targeted support for orphaned and vulnerable children.',
  },
];

export const newsTags = ['All', ...new Set(newsItems.map((n) => n.tag))];

export function getNewsBySlug(slug) {
  return newsItems.find((n) => n.slug === slug);
}
