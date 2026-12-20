import volunteerTeam from '../../assets/volunteer_team.jpg';
import womanGift from '../../assets/woman_gift.jpg';
import familyHug from '../../assets/family_hug.jpg';
import communityGroup from '../../assets/community_group.jpg';
import volunteerWater from '../../assets/volunteer_water.jpg';
import outreachVisit from '../../assets/outreach_visit.jpg';
import giftBags from '../../assets/gift_bags.jpg';
import girlsGifts from '../../assets/girls_gifts.jpg';
import childrenGifts from '../../assets/children_gifts.jpg';
import childrenBags from '../../assets/children_bags.jpg';
import volunteerOutdoors from '../../assets/volunteer_outdoors.jpg';
import childGift from '../../assets/child_gift.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

export default function Publications() {
  const { t } = useI18n();

  const reports = [
    { yr: '2024–25', img: familyHug },
    { yr: '2023–24', img: communityGroup },
    { yr: '2022–23', img: volunteerWater },
    { yr: '2021–22', img: outreachVisit },
    { yr: '2020–21', img: giftBags },
    { yr: '2019–20', img: girlsGifts },
  ];

  const issues = [
    { title: t('publications.issue1Title'), desc: t('publications.issue1Desc'), img: childrenGifts },
    { title: t('publications.issue2Title'), desc: t('publications.issue2Desc'), img: childrenBags },
    { title: t('publications.issue3Title'), desc: t('publications.issue3Desc'), img: volunteerOutdoors },
    { title: t('publications.issue4Title'), desc: t('publications.issue4Desc'), img: childGift },
  ];

  return (
    <div className="bg-sand-50 min-h-screen">
      <PageSEO title={t('seo.publications.title')} description={t('seo.publications.description')} path="/publications" />
      <PageHero
        image={volunteerTeam}
        title={t('publications.title')}
        lede={t('publications.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-sand-200">
        <h2 className="display text-2xl sm:text-3xl text-ocean-900 mb-6 lg:mb-8">
          {t('publications.magazineHeading')}
        </h2>
        <div className="bg-white border border-sand-200 rounded-panel p-6 sm:p-8 flex flex-col md:flex-row gap-8 items-center max-w-4xl">
          <div className="w-full md:w-48 aspect-[3/4] bg-sand-200 overflow-hidden shrink-0">
            <img loading="lazy" src={womanGift} className="w-full h-full object-cover" alt={t('publications.magazineAlt')} />
          </div>
          <div className="space-y-4">
            <h3 className="font-lora text-2xl font-semibold text-ocean-900">{t('publications.magazineTitle')}</h3>
            <p className="text-stone-600 font-medium text-body-sm leading-relaxed">{t('publications.magazineDesc')}</p>
            <Button to="/contact" variant="primary">{t('publications.requestCopy')}</Button>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-sand-200">
        <h2 className="display text-2xl sm:text-3xl text-ocean-900 mb-6 lg:mb-8">
          {t('publications.reportsHeading')}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {reports.map((rep, i) => (
            <div key={i} className="text-center">
              <div className="aspect-[3/4] bg-white border border-sand-200 overflow-hidden mb-3">
                <img
                  loading="lazy"
                  src={rep.img}
                  className="w-full h-full object-cover"
                  alt={t('publications.reportAlt').replace('{year}', rep.yr)}
                />
              </div>
              <h3 className="font-lora font-semibold text-ocean-900 text-xs leading-snug">
                {t('publications.annualReport')}
              </h3>
              <p className="text-meta font-semibold text-ember-700">{rep.yr}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="display text-2xl sm:text-3xl text-ocean-900 mb-6 lg:mb-8">
          {t('publications.newslettersHeading')}
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {issues.map((news, i) => (
            <div key={i} className="bg-white border border-sand-200 rounded-panel p-5 flex flex-col">
              <div className="aspect-[4/3] overflow-hidden mb-4 bg-sand-100">
                <img loading="lazy" src={news.img} className="w-full h-full object-cover" alt={news.title} />
              </div>
              <h3 className="font-lora font-semibold text-ocean-900 text-lg">{news.title}</h3>
              <p className="text-stone-600 font-medium text-body-sm leading-relaxed mt-1 mb-4">{news.desc}</p>
              <Button to="/contact" variant="quiet" size="sm" className="self-start mt-auto">
                {t('publications.requestIssue')}
              </Button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
