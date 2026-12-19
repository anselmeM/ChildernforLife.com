import React from 'react';
import volunteerUnloading from '../../assets/volunteer_unloading.jpg';
import volunteerDelivery from '../../assets/volunteer_delivery.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function ClimateAction() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.climate.title')} description={t('seo.climate.description')} path="/programs/climate" />
      <PageHero
        image={volunteerUnloading}
        eyebrow={t('nav.whatWeDo')}
        title={t('programs.climate.title')}
        lede={t('programs.climate.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('programs.climate.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-maize-400 rounded-2xl translate-x-2 translate-y-2 -z-10"></div>
              <img loading="lazy" src={volunteerDelivery} alt={t('programs.climate.imageAlt')} className="rounded-2xl shadow-md w-full h-auto" />
            </div>
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-ocean-900">{t('programs.climate.h2')}</h2>
              <p className="text-stone-600 font-bold text-[14.5px] leading-relaxed">{t('programs.climate.p1')}</p>
              <p className="text-stone-600 font-bold text-[14.5px] leading-relaxed">{t('programs.climate.p2')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
