import React from 'react';
import { useNavigate } from 'react-router-dom';
import childrenGifts from '../../assets/children_gifts.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function Fundraise() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.fundraise.title')} description={t('seo.fundraise.description')} path="/fundraise" />
      <PageHero
        image={childrenGifts}
        eyebrow={t('fundraise.eyebrow')}
        title={t('fundraise.title')}
        lede={t('fundraise.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed text-center max-w-2xl mx-auto">{t('fundraise.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: t('fundraise.card1Title'), desc: t('fundraise.card1Desc') },
              { title: t('fundraise.card2Title'), desc: t('fundraise.card2Desc') },
              { title: t('fundraise.card3Title'), desc: t('fundraise.card3Desc') }
            ].map((f, i) => (
              <div key={i} className="border border-sand-200 bg-sand-50 rounded-card p-8 hover:shadow-md transition-shadow">
                <h2 className="text-lg font-bold text-ocean-900 mb-3">{f.title}</h2>
                <p className="text-stone-600 font-medium text-xs leading-relaxed mb-6">{f.desc}</p>
                <button onClick={() => navigate('/contact')} className="text-ocean-700 font-bold text-xs uppercase hover:underline">{t('fundraise.start')}</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
