import suppliesArrival from '../../assets/supplies_arrival.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function EconomicResilience() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.economic.title')} description={t('seo.economic.description')} path="/programs/economic" />
      <PageHero
        image={suppliesArrival}
        eyebrow={t('nav.whatWeDo')}
        title={t('programs.economic.title')}
        lede={t('programs.economic.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-lede text-stone-600 font-medium leading-relaxed max-w-4xl">
            {t('programs.economic.intro')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: t('programs.economic.card1Title'), desc: t('programs.economic.card1Desc') },
              { title: t('programs.economic.card2Title'), desc: t('programs.economic.card2Desc') },
              { title: t('programs.economic.card3Title'), desc: t('programs.economic.card3Desc') },
            ].map((item, i) => (
              <div key={i} className="bg-sand-50 border border-sand-200 rounded-panel p-6 sm:p-8">
                <h2 className="font-lora text-lg font-semibold text-ocean-900 mb-3">{item.title}</h2>
                <p className="text-stone-600 font-medium text-body-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
