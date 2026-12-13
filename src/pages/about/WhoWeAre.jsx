import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import aboutHero from '../../assets/about_hero.jpg';
import aboutWomenHand from '../../assets/about_women_hand.jpg';
import heroStudents from '../../assets/hero_students.jpg';
import PageSEO from '../../components/PageSEO';
import { useI18n } from '../../i18n/useI18n';

export default function WhoWeAre() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="About Us" description="Learn about Children for Life's mission, values, and commitment to protecting vulnerable children across Africa." path="/about/who" />
      <div className="relative h-[280px] sm:h-[360px] lg:h-[480px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${aboutHero})` }}>
        <div className="absolute inset-0 bg-black/50 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-white/80 hover:text-white font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> {t('common.backToHome')}
          </button>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">{t('who.title')}</h1>
          <p className="text-sm md:text-base text-gray-200 font-bold max-w-3xl leading-relaxed mb-8">{t('who.tagline')}</p>
        </div>
      </div>

      <section className="py-12 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img loading="lazy" src={aboutWomenHand} className="rounded-3xl shadow-lg w-full h-[400px] object-cover" alt={t('who.imageAlt')} />
          </div>
          <div className="lg:pl-6">
            <h2 className="text-2xl sm:text-3xl font-black text-[#005c7a] mb-6">{t('who.title')}</h2>
            <div className="text-gray-600 text-sm leading-relaxed font-semibold space-y-6">
              <p>{t('who.intro1')}</p>
              <p>{t('who.intro2')}</p>
              <p>{t('who.intro3')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-24 bg-gray-50 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#005c7a] mb-6">{t('who.missionVisionValues')}</h2>
            <ul className="space-y-6 text-gray-600 text-sm font-semibold">
              <li className="flex items-start">
                <span className="text-[#f37021] mr-2.5 mt-1">•</span>
                <span><strong>{t('who.visionLabel')}</strong> {t('who.vision')}</span>
              </li>
              <li className="flex items-start">
                <span className="text-[#f37021] mr-2.5 mt-1">•</span>
                <span><strong>{t('who.missionLabel')}</strong> {t('who.mission')}</span>
              </li>
              <li className="flex flex-col space-y-3 pt-2">
                <div className="flex items-start">
                  <span className="text-[#f37021] mr-2.5 mt-1">•</span>
                  <span><strong>{t('who.coreValues')}</strong></span>
                </div>
                <div className="pl-6 space-y-4">
                  <div>
                    <h3 className="font-lora text-[12.5px] uppercase font-black text-gray-900 tracking-wider mb-1">{t('who.diversity')}</h3>
                    <p className="text-[12.5px] text-gray-500 font-semibold leading-relaxed">{t('who.diversityText')}</p>
                  </div>
                  <div>
                    <h3 className="font-lora text-[12.5px] uppercase font-black text-gray-900 tracking-wider mb-1">{t('who.integrity')}</h3>
                    <p className="text-[12.5px] text-gray-500 font-semibold leading-relaxed">{t('who.integrityText')}</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <img loading="lazy" src={heroStudents} className="rounded-3xl shadow-lg w-full h-[400px] object-cover" alt={t('who.visionImageAlt')} />
          </div>
        </div>
      </section>
    </div>
  );
}
