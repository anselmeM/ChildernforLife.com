import React from 'react';
import { useNavigate } from 'react-router-dom';
import sallyStory from '../../assets/sally_story.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function LeaveLegacy() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.legacy.title')} description={t('seo.legacy.description')} path="/leave-legacy" />
      <PageHero
        image={sallyStory}
        eyebrow={t('legacy.eyebrow')}
        title={t('legacy.title')}
        lede={t('legacy.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('legacy.intro')}</p>
          <div className="border border-sand-200 bg-sand-50 p-8 rounded-3xl">
            <h2 className="text-xl font-black text-ocean-900 mb-4">{t('legacy.whyTitle')}</h2>
            <p className="text-stone-600 font-bold text-[14.5px] leading-relaxed mb-4">{t('legacy.whyP1')}</p>
            <p className="text-stone-600 font-bold text-[14.5px] leading-relaxed">{t('legacy.whyP2')}</p>
            <div className="pt-6">
              <button onClick={() => navigate('/contact')} className="bg-ocean-500 hover:bg-ocean-700 text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-wider inline-block">{t('legacy.contactTeam')}</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
