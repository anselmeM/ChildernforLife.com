import React from 'react';
import { Heart, BookOpen, Users, ShieldAlert, Sparkles } from 'lucide-react';
import outreachVisit from '../../assets/outreach_visit.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function Competencies() {
  const { t } = useI18n();

  const goals = [
    { num: '01', title: t('competencies.goal1Title'), desc: t('competencies.goal1Desc'), icon: <Heart className="w-6 h-6 text-ocean-700" />, bg: 'bg-sand-50 border-sand-200' },
    { num: '02', title: t('competencies.goal2Title'), desc: t('competencies.goal2Desc'), icon: <BookOpen className="w-6 h-6 text-ocean-700" />, bg: 'bg-sand-50 border-sand-200' },
    { num: '03', title: t('competencies.goal3Title'), desc: t('competencies.goal3Desc'), icon: <Users className="w-6 h-6 text-ocean-700" />, bg: 'bg-sand-50 border-sand-200' },
    { num: '04', title: t('competencies.goal4Title'), desc: t('competencies.goal4Desc'), icon: <ShieldAlert className="w-6 h-6 text-ocean-700" />, bg: 'bg-sand-50 border-sand-200' },
    { num: '05', title: t('competencies.goal5Title'), desc: t('competencies.goal5Desc'), icon: <Sparkles className="w-6 h-6 text-ocean-700" />, bg: 'bg-sand-50 border-sand-200' },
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
        <div className="space-y-16">
          <p className="text-stone-600 font-medium text-lg leading-relaxed max-w-3xl">{t('competencies.intro')}</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {goals.map((goal, idx) => (
              <div key={idx} className={`border rounded-feature p-8 flex items-start space-x-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden bg-white ${goal.num === '05' ? 'lg:col-span-2' : ''}`}>
                <div className="absolute right-4 bottom-[-10px] text-8xl font-bold text-sand-200/50 select-none z-0">{goal.num}</div>
                <div className="relative z-10 flex flex-col sm:flex-row items-start sm:space-x-6 w-full">
                  <div className={`p-4 rounded-card ${goal.bg.split(' ')[0]} border ${goal.bg.split(' ')[1]} mb-4 sm:mb-0 flex-shrink-0`}>{goal.icon}</div>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3.5">
                      <span className="text-ember-600 text-xs font-bold tracking-widest uppercase bg-sun-500/15 px-3 py-1 rounded-full">
                        {t('competencies.goal')} {goal.num}
                      </span>
                      <h2 className="text-lg font-bold text-ocean-900">{goal.title}</h2>
                    </div>
                    <p className="text-stone-600 font-medium text-xs leading-relaxed max-w-xl">{goal.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
