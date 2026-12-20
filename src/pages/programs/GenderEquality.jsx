import girlsGifts from '../../assets/girls_gifts.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Figure from '../../components/ui/Figure';
import { useI18n } from '../../i18n/useI18n';

export default function GenderEquality() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.gender.title')} description={t('seo.gender.description')} path="/programs/gender" />
      <PageHero
        image={girlsGifts}
        eyebrow={t('nav.whatWeDo')}
        title={t('programs.gender.title')}
        lede={t('programs.gender.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-lede text-stone-600 font-medium leading-relaxed max-w-4xl">
            {t('programs.gender.intro')}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <h2 className="display text-2xl sm:text-3xl text-ocean-900">{t('programs.gender.h2')}</h2>
              <p className="text-stone-600 font-medium text-body leading-relaxed">{t('programs.gender.p1')}</p>
              <p className="text-stone-600 font-medium text-body leading-relaxed">{t('programs.gender.p2')}</p>
            </div>
            <div className="lg:col-span-6">
              <Figure src={girlsGifts} alt={t('programs.gender.imageAlt')} ratio="aspect-[4/3]" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
