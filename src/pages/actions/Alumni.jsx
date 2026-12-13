import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import ugirlsGraduation from '../../assets/ugirls_graduation.jpg';
import cleanEnergy from '../../assets/clean_energy.jpg';
import PageSEO from '../../components/PageSEO';
import { useI18n } from '../../i18n/useI18n';

export default function Alumni() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.alumni.title')} description={t('seo.alumni.description')} path="/alumni" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${ugirlsGraduation})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-maize-400 hover:text-maize-500 font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> {t('common.backToHome')}
          </button>
          <span className="text-[13px] font-black text-maize-400 uppercase tracking-widest mb-3 block">{t('nav.takeAction')}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">{t('alumni.title')}</h1>
          <p className="text-base md:text-lg text-sand-100 font-bold max-w-2xl leading-relaxed">{t('alumni.subtitle')}</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          <p className="text-stone-600 text-lg font-medium leading-relaxed text-center max-w-2xl mx-auto">{t('alumni.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { name: "Sarah Jenkins", role: t('alumni.testimonial1Role'), text: t('alumni.testimonial1Text'), img: ugirlsGraduation },
              { name: "David Chen", role: t('alumni.testimonial2Role'), text: t('alumni.testimonial2Text'), img: cleanEnergy }
            ].map((al, i) => (
              <div key={i} className="bg-sand-50 border border-sand-200 rounded-3xl p-8 flex flex-col md:flex-row gap-6 items-center">
                <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 shadow-md">
                  <img loading="lazy" src={al.img} className="w-full h-full object-cover" alt={al.name} />
                </div>
                <div>
                  <p className="italic text-stone-600 font-semibold text-[14px] leading-relaxed mb-4">"{al.text}"</p>
                  <h2 className="font-lora font-black text-ocean-900 text-base">{al.name}</h2>
                  <p className="text-ocean-700 font-bold text-xs">{al.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
