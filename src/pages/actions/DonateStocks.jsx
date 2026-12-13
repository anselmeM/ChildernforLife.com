import React from 'react';
import { useNavigate } from 'react-router-dom';
import sallyStory from '../../assets/sally_story.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function DonateStocks() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.stocks.title')} description={t('seo.stocks.description')} path="/donate/stocks" />
      <PageHero
        image={sallyStory}
        eyebrow={t('nav.donate')}
        title={t('stocks.title')}
        lede={t('stocks.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('stocks.intro')}</p>
          <div className="bg-sand-50 rounded-3xl p-8 border border-sand-200 space-y-4">
            <h2 className="text-xl font-black text-ocean-900 mb-2">{t('stocks.howTo')}</h2>
            <ol className="list-decimal pl-6 space-y-3 text-stone-600 font-bold text-[14.5px] leading-relaxed">
              <li>{t('stocks.step1')}</li>
              <li>{t('stocks.step2')}</li>
              <li>{t('stocks.step3')}</li>
            </ol>
            <div className="pt-4">
              <button onClick={() => navigate('/contact')} className="bg-ocean-500 hover:bg-ocean-700 text-white px-6 py-3 rounded-full text-xs font-black uppercase tracking-wider inline-block">{t('stocks.requestForm')}</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
