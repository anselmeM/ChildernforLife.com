import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import sallyStory from '../../assets/sally_story.jpg';
import PageSEO from '../../components/PageSEO';
import { useI18n } from '../../i18n/useI18n';

export default function StrategicPlan() {
  const navigate = useNavigate();
  const { t } = useI18n();

  const pillars = [
    { title: t('programs.strategic.pillar1Title'), desc: t('programs.strategic.pillar1Desc') },
    { title: t('programs.strategic.pillar2Title'), desc: t('programs.strategic.pillar2Desc') },
    { title: t('programs.strategic.pillar3Title'), desc: t('programs.strategic.pillar3Desc') }
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.strategic.title')} description={t('seo.strategic.description')} path="/programs/strategic" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${sallyStory})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-maize-400 hover:text-maize-500 font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> {t('common.backToHome')}
          </button>
          <span className="text-[13px] font-black text-maize-400 uppercase tracking-widest mb-3 block">{t('nav.whatWeDo')}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">{t('programs.strategic.title')}</h1>
          <p className="text-base md:text-lg text-sand-100 font-bold max-w-2xl leading-relaxed">{t('programs.strategic.subtitle')}</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-10">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('programs.strategic.intro')}</p>
          <div className="space-y-6">
            {pillars.map((p, i) => (
              <div key={i} className="border-b border-sand-200 pb-6">
                <h2 className="text-xl font-black text-ocean-900 mb-2">{p.title}</h2>
                <p className="text-stone-600 font-semibold text-[14.5px] leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
