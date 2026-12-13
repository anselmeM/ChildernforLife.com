import React from 'react';
import { useNavigate } from 'react-router-dom';
import monthlyGiving from '../../assets/monthly_giving.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function BecomePartner() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.partner.title')} description={t('seo.partner.description')} path="/partner" />
      <PageHero
        image={monthlyGiving}
        eyebrow={t('partner.eyebrow')}
        title={t('partner.title')}
        lede={t('partner.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed text-center max-w-2xl mx-auto">{t('partner.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-ocean-900">{t('partner.whyHeading')}</h2>
              <ul className="space-y-4 text-stone-600 font-bold text-[14.5px] leading-relaxed">
                <li className="flex items-start"><span className="text-ocean-700 mr-2">✔</span><span>{t('partner.bullet1')}</span></li>
                <li className="flex items-start"><span className="text-ocean-700 mr-2">✔</span><span>{t('partner.bullet2')}</span></li>
                <li className="flex items-start"><span className="text-ocean-700 mr-2">✔</span><span>{t('partner.bullet3')}</span></li>
              </ul>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); alert(t('partner.successAlert')); navigate('/'); }} className="space-y-4 bg-sand-50 border border-sand-200 p-8 rounded-3xl">
              <div>
                <label htmlFor="partner-company" className="block text-xs font-bold text-stone-600 uppercase mb-1">{t('partner.companyLabel')}</label>
                <input id="partner-company" required type="text" className="w-full border border-sand-200 rounded-lg px-4 py-2 font-semibold focus:outline-none focus:border-ocean-700" />
              </div>
              <div>
                <label htmlFor="partner-contact" className="block text-xs font-bold text-stone-600 uppercase mb-1">{t('partner.contactNameLabel')}</label>
                <input id="partner-contact" required type="text" className="w-full border border-sand-200 rounded-lg px-4 py-2 font-semibold focus:outline-none focus:border-ocean-700" />
              </div>
              <div>
                <label htmlFor="partner-email" className="block text-xs font-bold text-stone-600 uppercase mb-1">{t('partner.contactEmailLabel')}</label>
                <input id="partner-email" required type="email" className="w-full border border-sand-200 rounded-lg px-4 py-2 font-semibold focus:outline-none focus:border-ocean-700" />
              </div>
              <button type="submit" className="w-full bg-ocean-500 text-white font-extrabold py-3.5 rounded-xl hover:bg-ocean-700 uppercase text-xs tracking-wider transition-colors shadow-sm mt-4">{t('partner.submitButton')}</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
