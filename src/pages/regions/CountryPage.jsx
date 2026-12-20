import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AfricaMap from '../../AfricaMap';
import { getCountry } from '../../data/countries';
import { newsItems } from '../../data/news';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';
import childBackpack from '../../assets/child_backpack.jpg';
import communityGifts from '../../assets/community_gifts.jpg';

// Verified programme areas from the old-site organisation profile. Country-
// specific statistics, quotes and partner logos were removed because they were
// placeholder content.
const FOCUS_AREAS = [
  { titleKey: 'country.focus1Title', descKey: 'country.focus1Desc' },
  { titleKey: 'country.focus2Title', descKey: 'country.focus2Desc' },
  { titleKey: 'country.focus3Title', descKey: 'country.focus3Desc' },
  { titleKey: 'country.focus4Title', descKey: 'country.focus4Desc' },
  { titleKey: 'country.focus5Title', descKey: 'country.focus5Desc' },
];

const APPROACH_KEYS = [
  'country.approach1',
  'country.approach2',
  'country.approach3',
  'country.approach4',
];

const NEXT_STEPS = [
  {
    titleKey: 'country.nextStocksTitle',
    descKey: 'country.nextStocksText',
    ctaKey: 'country.learnMore',
    to: '/donate/stocks',
  },
  {
    titleKey: 'country.nextFundraiseTitle',
    descKey: 'country.nextFundraiseText',
    ctaKey: 'country.startCampaign',
    to: '/fundraise',
  },
  {
    titleKey: 'country.nextLegacyTitle',
    descKey: 'country.nextLegacyText',
    ctaKey: 'country.learnMore',
    to: '/leave-legacy',
  },
];

export default function CountryPage() {
  const { t } = useI18n();
  const { slug } = useParams();
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  const data = getCountry(slug);
  const countryName = t(data.nameKey);
  const lede = t('country.genericLede').replace('{name}', countryName);
  const body = t('country.genericBody').replace('{name}', countryName);
  const activeFocus = FOCUS_AREAS[activeTabIdx] || FOCUS_AREAS[0];
  const latestNews = newsItems.slice(0, 2);

  return (
    <div className="bg-white min-h-screen relative overflow-hidden">
      <PageSEO title={countryName} description={body} path={`/regions/${slug}`} />
      <PageHero
        image={data.bg}
        align="bottom"
        height="tall"
        back={{ to: '/regions/where', label: t('nav.whereWeWork') }}
        title={countryName}
        titleClassName="text-3xl sm:text-5xl lg:text-7xl"
        lede={lede}
      >
        <div className="mt-8 h-8 w-1 bg-ember-600" aria-hidden="true" />
      </PageHero>

      {/* Africa map backdrop + overlapping country card */}
      <div className="relative bg-white pb-24 pt-32 lg:pt-0">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 opacity-60 flex items-center justify-center scale-[2.2] transform translate-y-24 -translate-x-24">
            <AfricaMap activeCountry={slug} />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7"></div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:-mt-72">
            <div className="bg-sand-50 rounded-panel pt-8 lg:pt-12 px-6 lg:px-10 pb-8 lg:pb-10 w-full max-w-[420px] relative border border-sand-200 overflow-hidden flex flex-col justify-between">
              <div>
                <h2 className="font-lora text-center text-xl sm:text-2xl lg:text-3xl font-semibold text-ocean-900 mb-6 lg:mb-8">
                  {t('country.effectHeading').replace('{name}', countryName)}
                </h2>
                <div className="mb-8 overflow-hidden rounded-control">
                  <img
                    loading="lazy"
                    src={childBackpack}
                    className="w-full h-44 object-cover"
                    alt={t('country.impactAlt')}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-6">
                {FOCUS_AREAS.slice(0, 4).map((area) => (
                  <p key={area.titleKey} className="text-sm font-semibold text-ocean-900 leading-snug">
                    {t(area.titleKey)}
                  </p>
                ))}
              </div>

              <div className="flex justify-center mt-8">
                <Button to="/donate" variant="primary" className="w-full">
                  {t('nav.donate')}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Locally-led solutions */}
      <section className="bg-sand-50 py-12 sm:py-20 lg:py-24 border-t border-b border-sand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-lora text-2xl sm:text-3xl font-semibold text-ocean-900 mb-4">
              {t('country.solutionsTitle')}
            </h2>
            <p className="text-stone-600 font-medium text-body-sm leading-relaxed max-w-3xl mx-auto">
              {t('who.intro3')}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col space-y-4">
              {FOCUS_AREAS.map((area, idx) => (
                <button
                  key={area.titleKey}
                  type="button"
                  onClick={() => setActiveTabIdx(idx)}
                  aria-pressed={activeTabIdx === idx}
                  className={`text-left p-6 rounded-control transition-colors font-semibold text-sm flex items-center justify-between border ${
                    activeTabIdx === idx
                      ? 'bg-ocean-800 text-white border-ocean-800'
                      : 'bg-white text-ocean-900 border-sand-200 hover:border-ocean-900'
                  }`}
                >
                  <span className="pr-4 leading-relaxed">{t(area.titleKey)}</span>
                  <span className="text-xs font-semibold" aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="rounded-panel overflow-hidden bg-sand-100 mb-8">
                <img
                  loading="lazy"
                  src={data.bg}
                  className="w-full h-[320px] object-cover"
                  alt=""
                />
              </div>
              <div>
                <h3 className="font-lora text-2xl font-semibold text-ocean-900 leading-snug mb-4">
                  {t(activeFocus.titleKey)}
                </h3>
                <p className="text-stone-600 font-medium leading-relaxed">
                  {t(activeFocus.descKey)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership approach */}
      <section className="bg-white py-12 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-lora text-2xl sm:text-3xl font-semibold text-ocean-900 mb-2">
            {t('country.partnershipTitle')}
          </h2>
          <p className="text-stone-600 font-medium text-sm mb-12">
            {t('country.partnershipText')}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPROACH_KEYS.map((key, idx) => (
              <div key={key} className="bg-white border border-sand-200 rounded-panel p-6">
                <span className="block font-lora text-2xl text-ember-600 mb-3" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-body-sm font-semibold text-ocean-900 leading-snug">{t(key)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories from the field (real news entries) */}
      <section className="py-12 sm:py-20 lg:py-24 bg-sand-50 border-t border-b border-sand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-3">
              <h2 className="font-lora text-2xl sm:text-3xl font-semibold text-ocean-900 leading-tight mb-4">
                {t('news.title')}
              </h2>
              <p className="text-eyebrow font-semibold text-stone-600 mb-8">
                {t('country.voicesEyebrow')}
              </p>
              <Link
                to="/news"
                className="inline-flex text-sm font-semibold text-ocean-900 underline decoration-1 underline-offset-4 hover:text-ember-700"
              >
                {t('home.allNews')}
              </Link>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-6">
              {latestNews.map((item) => (
                <article key={item.slug} className="bg-white border border-sand-200 rounded-panel overflow-hidden flex flex-col">
                  <Link to={`/news/${item.slug}`} className="block" aria-label={item.title}>
                    <img
                      loading="lazy"
                      src={item.imgCard || item.img}
                      alt=""
                      className="w-full aspect-[16/9] object-cover"
                    />
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-meta text-stone-600 mb-2">
                      <span className="text-ember-700 font-semibold">{item.tag}</span>
                      <span>{item.date}</span>
                    </div>
                    <h3 className="font-lora text-xl font-semibold text-ocean-900 leading-snug mb-2">
                      <Link to={`/news/${item.slug}`} className="hover:text-ember-700 transition-colors">
                        {item.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed mb-4">{item.excerpt}</p>
                    <Link
                      to={`/news/${item.slug}`}
                      className="mt-auto text-sm font-semibold text-ember-700 underline underline-offset-4"
                    >
                      {t('news.readArticle')}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Force for good banner */}
      <section className="relative h-[400px] flex items-center overflow-hidden">
        <img
          src={communityGifts}
          alt=""
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-ocean-900/70" aria-hidden="true" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="bg-sand-50 border border-sand-200 rounded-panel p-8 sm:p-10 max-w-sm text-center">
            <h3 className="display text-2xl text-ocean-900 mb-3">{t('country.forceTitle')}</h3>
            <p className="text-stone-600 font-medium text-sm leading-relaxed mb-8">
              {t('country.forceText')}
            </p>
            <Button to="/donate" variant="primary">
              {t('nav.donate')}
            </Button>
            <p className="text-meta font-medium text-stone-600 mt-6">{t('country.forceSmall')}</p>
          </div>
        </div>
      </section>

      {/* Take the next step */}
      <section className="py-12 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-lora text-2xl sm:text-3xl font-semibold text-ocean-900 text-center mb-12">
            {t('country.nextStepTitle')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {NEXT_STEPS.map((step) => (
              <div
                key={step.titleKey}
                className="bg-sand-50 rounded-panel p-8 border border-sand-200 flex flex-col items-center justify-between text-center"
              >
                <div>
                  <h3 className="font-lora text-lg font-semibold text-ocean-900 mb-3">
                    {t(step.titleKey)}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed mb-8">
                    {t(step.descKey)}
                  </p>
                </div>
                <Button to={step.to} variant="quiet">
                  {t(step.ctaKey)}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
