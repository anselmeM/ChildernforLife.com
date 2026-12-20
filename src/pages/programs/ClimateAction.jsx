import volunteerUnloading from '../../assets/volunteer_unloading.jpg';
import volunteerDelivery from '../../assets/volunteer_delivery.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Figure from '../../components/ui/Figure';
import { useI18n } from '../../i18n/useI18n';

export default function ClimateAction() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.climate.title')} description={t('seo.climate.description')} path="/programs/climate" />
      <PageHero
        image={volunteerUnloading}
        eyebrow={t('nav.whatWeDo')}
        title={t('programs.climate.title')}
        lede={t('programs.climate.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-lede text-stone-600 font-medium leading-relaxed max-w-4xl">
            {t('programs.climate.intro')}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <Figure src={volunteerDelivery} alt={t('programs.climate.imageAlt')} ratio="aspect-[4/3]" />
            </div>
            <div className="lg:col-span-6 space-y-6">
              <h2 className="display text-2xl sm:text-3xl text-ocean-900">{t('programs.climate.h2')}</h2>
              <p className="text-stone-600 font-medium text-body leading-relaxed">{t('programs.climate.p1')}</p>
              <p className="text-stone-600 font-medium text-body leading-relaxed">{t('programs.climate.p2')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
