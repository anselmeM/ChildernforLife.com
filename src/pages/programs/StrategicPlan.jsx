import volunteersTree from '../../assets/volunteers_tree.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function StrategicPlan() {
  const { t } = useI18n();

  const pillars = [
    { title: t('programs.strategic.pillar1Title'), desc: t('programs.strategic.pillar1Desc') },
    { title: t('programs.strategic.pillar2Title'), desc: t('programs.strategic.pillar2Desc') },
    { title: t('programs.strategic.pillar3Title'), desc: t('programs.strategic.pillar3Desc') },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.strategic.title')} description={t('seo.strategic.description')} path="/programs/strategic" />
      <PageHero
        image={volunteersTree}
        eyebrow={t('nav.whatWeDo')}
        title={t('programs.strategic.title')}
        lede={t('programs.strategic.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-10">
          <p className="text-lede text-stone-600 font-medium leading-relaxed">
            {t('programs.strategic.intro')}
          </p>
          <div className="space-y-6">
            {pillars.map((p, i) => (
              <div key={i} className="border-b border-sand-200 pb-6">
                <h2 className="font-lora text-xl font-semibold text-ocean-900 mb-2">{p.title}</h2>
                <p className="text-stone-600 font-medium text-body leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
