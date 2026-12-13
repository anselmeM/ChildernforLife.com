import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import monthlyGiving from '../../assets/monthly_giving.jpg';
import PageSEO from '../../components/PageSEO';
import { useI18n } from '../../i18n/useI18n';

export default function DonateMonthly() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.monthly.title')} description={t('seo.monthly.description')} path="/donate/monthly" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${monthlyGiving})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-maize-400 hover:text-maize-500 font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> {t('common.backToHome')}
          </button>
          <span className="text-[13px] font-black text-maize-400 uppercase tracking-widest mb-3 block">{t('monthly.eyebrow')}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">{t('monthly.title')}</h1>
          <p className="text-base md:text-lg text-sand-100 font-bold max-w-2xl leading-relaxed">{t('monthly.subtitle')}</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('monthly.intro')}</p>
          <div className="text-left space-y-3">
            <h2 className="text-[11px] font-black text-ocean-700 uppercase tracking-widest text-center">{t('monthly.sponsorshipHeading')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { amt: 20, designation: 'child-sponsorship', title: t('monthly.childTitle'), text: t('monthly.childDesc') },
                { amt: 600, designation: 'class-sponsorship', title: t('monthly.classTitle'), text: t('monthly.classDesc') },
              ].map((s) => (
                <button
                  key={s.amt}
                  type="button"
                  onClick={() => navigate('/donate', { state: { amountUsd: s.amt, frequency: 'monthly', designation: s.designation } })}
                  className="text-left border-2 border-ocean-700/20 rounded-2xl p-6 bg-sand-50 flex flex-col justify-between hover:border-ocean-700 transition-all"
                >
                  <div>
                    <div className="text-2xl font-black text-ocean-700 mb-1">${s.amt}<span className="text-xs font-bold text-stone-400">{t('monthly.perMonth')}</span></div>
                    <div className="font-black text-sm text-ocean-900 mb-1">{s.title}</div>
                  </div>
                  <div className="text-stone-600 font-bold text-xs leading-relaxed">{s.text}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { amt: 15, text: t('monthly.books') },
              { amt: 35, text: t('monthly.solar') },
              { amt: 75, text: t('monthly.water') }
            ].map((m, i) => (
              <div key={i} className="border-2 border-sand-200 rounded-2xl p-6 bg-sand-50 flex flex-col justify-between hover:border-ocean-700 transition-all cursor-pointer" onClick={() => navigate('/donate', { state: { amountUsd: m.amt, frequency: 'monthly' } })}>
                <div className="text-2xl font-black text-ocean-700 mb-2">${m.amt}</div>
                <div className="text-stone-600 font-bold text-xs leading-relaxed">{m.text}</div>
              </div>
            ))}
          </div>
          <div className="pt-6">
            <button onClick={() => navigate('/donate', { state: { frequency: 'monthly' } })} className="bg-ember-600 text-white font-extrabold px-10 py-4 rounded-full hover:bg-ember-700 uppercase text-xs tracking-wider shadow-md">{t('monthly.start')}</button>
          </div>
        </div>
      </section>
    </div>
  );
}
