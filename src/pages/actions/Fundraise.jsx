import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import heroStudents from '../../assets/hero_students.jpg';
import PageSEO from '../../components/PageSEO';
import { useI18n } from '../../i18n/useI18n';

export default function Fundraise() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.fundraise.title')} description={t('seo.fundraise.description')} path="/fundraise" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${heroStudents})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-maize-400 hover:text-maize-500 font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> {t('common.backToHome')}
          </button>
          <span className="text-[13px] font-black text-maize-400 uppercase tracking-widest mb-3 block">{t('fundraise.eyebrow')}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">{t('fundraise.title')}</h1>
          <p className="text-base md:text-lg text-sand-100 font-bold max-w-2xl leading-relaxed">{t('fundraise.subtitle')}</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed text-center max-w-2xl mx-auto">{t('fundraise.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: t('fundraise.card1Title'), desc: t('fundraise.card1Desc') },
              { title: t('fundraise.card2Title'), desc: t('fundraise.card2Desc') },
              { title: t('fundraise.card3Title'), desc: t('fundraise.card3Desc') }
            ].map((f, i) => (
              <div key={i} className="border border-sand-200 bg-sand-50 rounded-2xl p-8 hover:shadow-md transition-shadow">
                <h2 className="text-lg font-black text-ocean-900 mb-3">{f.title}</h2>
                <p className="text-stone-600 font-bold text-xs leading-relaxed mb-6">{f.desc}</p>
                <button onClick={() => navigate('/contact')} className="text-ocean-700 font-black text-xs uppercase hover:underline">{t('fundraise.start')}</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
