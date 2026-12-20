import childBackpack from '../../assets/child_backpack.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

export default function Placements() {
  const { t } = useI18n();

  const placements = [
    { title: t('placements.item1Title'), loc: 'Dar es Salaam, Tanzania', dur: t('placements.duration12'), desc: t('placements.item1Desc') },
    { title: t('placements.item2Title'), loc: 'Addis Ababa, Ethiopia', dur: t('placements.duration24'), desc: t('placements.item2Desc') },
    { title: t('placements.item3Title'), loc: 'Mbeya, Tanzania', dur: t('placements.duration18'), desc: t('placements.item3Desc') },
    { title: t('placements.item4Title'), loc: 'Morogoro, Tanzania', dur: t('placements.duration12'), desc: t('placements.item4Desc') },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.placements.title')} description={t('seo.placements.description')} path="/placements" />
      <PageHero
        image={childBackpack}
        eyebrow={t('nav.takeAction')}
        title={t('placements.title')}
        lede={t('placements.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-lede text-stone-600 font-medium leading-relaxed max-w-4xl">{t('placements.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {placements.map((p, i) => (
              <div key={i} className="bg-sand-50 border border-sand-200 rounded-panel p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start gap-4 mb-4">
                    <h2 className="font-lora text-xl font-semibold text-ocean-900">{p.title}</h2>
                    <span className="bg-white border border-sand-200 text-stone-600 text-meta font-semibold px-2.5 py-1 rounded-control whitespace-nowrap">
                      {p.dur}
                    </span>
                  </div>
                  <p className="text-body-sm text-ocean-700 font-semibold mb-4">{p.loc}</p>
                  <p className="text-body-sm text-stone-600 font-medium leading-relaxed mb-6">{p.desc}</p>
                </div>
                <Button to="/volunteer" variant="primary" size="sm" className="self-start">
                  {t('placements.applyButton')}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
