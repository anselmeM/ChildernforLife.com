import React from 'react';
import outreachHall from '../../assets/outreach_hall.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function WhereWeWork() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.where.title')} description={t('seo.where.description')} path="/regions/where" />
      <PageHero
        image={outreachHall}
        eyebrow={t('nav.regions')}
        title={t('where.title')}
        lede={t('regions.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('where.intro1')}</p>
          <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('where.intro2')}</p>
          <div className="bg-sand-50 border border-sand-200 rounded-feature p-8 space-y-6">
            <h2 className="text-xl font-bold text-ocean-900">{t('where.presenceTitle')}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-card p-6 border border-sand-100 shadow-sm">
                <h3 className="font-lora font-bold text-ocean-700 text-base mb-2">{t('where.eastAfrica')}</h3>
                <p className="text-stone-600 font-medium text-xs leading-relaxed">{t('where.eastCountries')}</p>
                <p className="text-stone-600 font-medium text-xs mt-2">{t('where.eastFocus')}</p>
              </div>
              <div className="bg-white rounded-card p-6 border border-sand-100 shadow-sm">
                <h3 className="font-lora font-bold text-ocean-700 text-base mb-2">{t('where.westAfrica')}</h3>
                <p className="text-stone-600 font-medium text-xs leading-relaxed">{t('where.westCountries')}</p>
                <p className="text-stone-600 font-medium text-xs mt-2">{t('where.westFocus')}</p>
              </div>
              <div className="bg-white rounded-card p-6 border border-sand-100 shadow-sm">
                <h3 className="font-lora font-bold text-ocean-700 text-base mb-2">{t('where.centralAfrica')}</h3>
                <p className="text-stone-600 font-medium text-xs leading-relaxed">{t('where.centralCountries')}</p>
                <p className="text-stone-600 font-medium text-xs mt-2">{t('where.centralFocus')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
