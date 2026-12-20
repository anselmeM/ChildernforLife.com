import outreachCrowd from '../../assets/outreach_crowd.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function AtAGlance() {
  const { t } = useI18n();

  const regions = [
    { region: t('where.eastAfrica'), countries: t('glance.eastCountries'), desc: t('glance.eastDesc') },
    { region: t('where.westAfrica'), countries: t('glance.westCountries'), desc: t('glance.westDesc') },
    { region: t('where.centralAfrica'), countries: t('glance.centralCountries'), desc: t('glance.centralDesc') },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.glance.title')} description={t('seo.glance.description')} path="/regions/glance" />
      <PageHero
        image={outreachCrowd}
        eyebrow={t('nav.regions')}
        title={t('glance.title')}
        lede={t('regions.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-lede text-stone-600 font-medium leading-relaxed max-w-4xl">{t('glance.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {regions.map((r, i) => (
              <div key={i} className="bg-sand-50 border border-sand-200 rounded-panel p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h2 className="font-lora text-xl font-semibold text-ocean-900 mb-2">{r.region}</h2>
                  <p className="text-meta font-semibold text-ocean-700 mb-4">{r.countries}</p>
                  <p className="text-body-sm text-stone-600 font-medium leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
