import React from 'react';
import communityGifts from '../../assets/community_gifts.jpg';
import elderGifts from '../../assets/elder_gifts.jpg';
import volunteerTeam from '../../assets/volunteer_team.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function WhoWeAre() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.whoWeAre.title')} description={t('seo.whoWeAre.description')} path="/about/who" />
      <PageHero
        image={communityGifts}
        title={t('who.title')}
        lede={t('who.tagline')}
        height="tall"
        overlayClassName="bg-black/50"
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <section className="py-12 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <img loading="lazy" src={elderGifts} className="rounded-3xl shadow-lg w-full h-[400px] object-cover" alt={t('who.imageAlt')} />
          </div>
          <div className="lg:pl-6">
            <h2 className="text-2xl sm:text-3xl font-black text-ocean-700 mb-6">{t('who.title')}</h2>
            <div className="text-stone-600 text-sm leading-relaxed font-semibold space-y-6">
              <p>{t('who.intro1')}</p>
              <p>{t('who.intro2')}</p>
              <p>{t('who.intro3')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-20 lg:py-24 bg-sand-50 border-t border-sand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-ocean-700 mb-6">{t('who.missionVisionValues')}</h2>
            <ul className="space-y-6 text-stone-600 text-sm font-semibold">
              <li className="flex items-start">
                <span className="text-ember-600 mr-2.5 mt-1">•</span>
                <span><strong>{t('who.visionLabel')}</strong> {t('who.vision')}</span>
              </li>
              <li className="flex items-start">
                <span className="text-ember-600 mr-2.5 mt-1">•</span>
                <span><strong>{t('who.missionLabel')}</strong> {t('who.mission')}</span>
              </li>
              <li className="flex flex-col space-y-3 pt-2">
                <div className="flex items-start">
                  <span className="text-ember-600 mr-2.5 mt-1">•</span>
                  <span><strong>{t('who.coreValues')}</strong></span>
                </div>
                <div className="pl-6 space-y-4">
                  <div>
                    <h3 className="font-lora text-[12.5px] uppercase font-black text-ocean-900 tracking-wider mb-1">{t('who.diversity')}</h3>
                    <p className="text-[12.5px] text-stone-600 font-semibold leading-relaxed">{t('who.diversityText')}</p>
                  </div>
                  <div>
                    <h3 className="font-lora text-[12.5px] uppercase font-black text-ocean-900 tracking-wider mb-1">{t('who.integrity')}</h3>
                    <p className="text-[12.5px] text-stone-600 font-semibold leading-relaxed">{t('who.integrityText')}</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <img loading="lazy" src={volunteerTeam} className="rounded-3xl shadow-lg w-full h-[400px] object-cover" alt={t('who.visionImageAlt')} />
          </div>
        </div>
      </section>
    </div>
  );
}
