import outreachVisit from '../../assets/outreach_visit.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function Competencies() {
  const { t } = useI18n();

  const goals = [
    { num: '01', title: t('competencies.goal1Title'), desc: t('competencies.goal1Desc') },
    { num: '02', title: t('competencies.goal2Title'), desc: t('competencies.goal2Desc') },
    { num: '03', title: t('competencies.goal3Title'), desc: t('competencies.goal3Desc') },
    { num: '04', title: t('competencies.goal4Title'), desc: t('competencies.goal4Desc') },
    { num: '05', title: t('competencies.goal5Title'), desc: t('competencies.goal5Desc') },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.competencies.title')} description={t('seo.competencies.description')} path="/about/competencies" />
      <PageHero
        image={outreachVisit}
        eyebrow={t('nav.about')}
        title={t('competencies.title')}
        lede={t('competencies.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-lede text-stone-600 font-medium leading-relaxed max-w-3xl">
            {t('competencies.intro')}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {goals.map((goal, idx) => (
              <div
                key={idx}
                className={`border border-sand-200 rounded-panel bg-white p-6 sm:p-8 ${
                  goal.num === '05' ? 'lg:col-span-2' : ''
                }`}
              >
                <p className="text-meta font-semibold text-ember-700 mb-2">
                  {t('competencies.goal')} {goal.num}
                </p>
                <h2 className="font-lora text-xl font-semibold text-ocean-900 mb-3">{goal.title}</h2>
                <p className="text-body-sm text-stone-600 font-medium leading-relaxed max-w-2xl">
                  {goal.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
