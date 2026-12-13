import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import sallyStory from '../../assets/sally_story.jpg';
import PageSEO from '../../components/PageSEO';
import { useI18n } from '../../i18n/useI18n';

export default function LeaveLegacy() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Leave a Legacy" description="Plan a legacy gift to ensure impact for future generations." path="/leave-legacy" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${sallyStory})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-[#ffc72c] hover:text-[#eebb22] font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> {t('common.backToHome')}
          </button>
          <span className="text-[13px] font-black text-[#ffc72c] uppercase tracking-widest mb-3 block">{t('legacy.eyebrow')}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">{t('legacy.title')}</h1>
          <p className="text-base md:text-lg text-gray-200 font-bold max-w-2xl leading-relaxed">{t('legacy.subtitle')}</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          <p className="text-gray-600 text-lg font-medium leading-relaxed">{t('legacy.intro')}</p>
          <div className="border border-gray-200 bg-gray-50 p-8 rounded-3xl">
            <h2 className="text-xl font-black text-gray-900 mb-4">{t('legacy.whyTitle')}</h2>
            <p className="text-gray-500 font-bold text-[14.5px] leading-relaxed mb-4">{t('legacy.whyP1')}</p>
            <p className="text-gray-500 font-bold text-[14.5px] leading-relaxed">{t('legacy.whyP2')}</p>
            <div className="pt-6">
              <button onClick={() => navigate('/contact')} className="bg-[#008cb3] hover:bg-[#005c7a] text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-wider inline-block">{t('legacy.contactTeam')}</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
