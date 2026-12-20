import communityGifts from '../../assets/community_gifts.jpg';
import elderGifts from '../../assets/elder_gifts.jpg';
import volunteerTeam from '../../assets/volunteer_team.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Figure from '../../components/ui/Figure';
import { useI18n } from '../../i18n/useI18n';

export default function WhoWeAre() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.whoWeAre.title')} description={t('seo.whoWeAre.description')} path="/about/who" />
      <PageHero
        image={communityGifts}
        title={t('who.title')}
        lede={t('who.tagline')}
        height="tall"
        overlayClassName="bg-ocean-900/70"
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <section className="py-12 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5">
            <Figure src={elderGifts} alt={t('who.imageAlt')} ratio="aspect-[4/3]" />
          </div>
          <div className="lg:col-span-7">
            <h2 className="display text-2xl sm:text-3xl text-ocean-900 mb-6">{t('who.title')}</h2>
            <div className="space-y-5 text-body text-stone-600 font-medium leading-relaxed">
              <p>{t('who.intro1')}</p>
              <p>{t('who.intro2')}</p>
              <p>{t('who.intro3')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-24 bg-sand-50 border-t border-sand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <h2 className="display text-2xl sm:text-3xl text-ocean-900 mb-6">
              {t('who.missionVisionValues')}
            </h2>
            <div className="space-y-6 text-body text-stone-600 font-medium leading-relaxed">
              <p>
                <strong className="font-semibold text-ocean-900">{t('who.visionLabel')}</strong>{' '}
                {t('who.vision')}
              </p>
              <p>
                <strong className="font-semibold text-ocean-900">{t('who.missionLabel')}</strong>{' '}
                {t('who.mission')}
              </p>
              <div className="border-t border-sand-200 pt-6">
                <p className="font-semibold text-ocean-900 mb-4">{t('who.coreValues')}</p>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-lora text-lg font-semibold text-ocean-900 mb-1">
                      {t('who.diversity')}
                    </h3>
                    <p className="text-body-sm leading-relaxed">{t('who.diversityText')}</p>
                  </div>
                  <div>
                    <h3 className="font-lora text-lg font-semibold text-ocean-900 mb-1">
                      {t('who.integrity')}
                    </h3>
                    <p className="text-body-sm leading-relaxed">{t('who.integrityText')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <Figure src={volunteerTeam} alt={t('who.visionImageAlt')} ratio="aspect-[4/3]" />
          </div>
        </div>
      </section>
    </div>
  );
}
