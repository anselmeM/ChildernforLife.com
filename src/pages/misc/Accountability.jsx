import React from 'react';
import { useNavigate } from 'react-router-dom';
import heroStudents from '../../assets/hero_students.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function Accountability() {
  const navigate = useNavigate();
  const { t } = useI18n();

  const funds = [
    { pct: '75%', label: t('accountability.fund1Label') },
    { pct: '10%', label: t('accountability.fund2Label') },
    { pct: '15%', label: t('accountability.fund3Label') },
  ];

  const docs = [t('accountability.doc1'), t('accountability.doc2'), t('accountability.doc3')];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.accountability.title')} description={t('seo.accountability.description')} path="/accountability" />
      <PageHero
        image={heroStudents}
        eyebrow={t('accountability.eyebrow')}
        title={t('accountability.title')}
        lede={t('accountability.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('accountability.intro')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {funds.map((item) => (
            <div key={item.pct} className="bg-sand-50 border border-ocean-700/15 rounded-3xl p-6 text-center">
              <p className="text-3xl font-black text-ocean-700">{item.pct}</p>
              <p className="text-stone-600 font-bold text-xs leading-relaxed mt-2">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="bg-sand-50 border border-sand-200 p-8 rounded-3xl space-y-4">
          <h2 className="text-xl font-black text-ocean-900 mb-2">{t('accountability.accreditationTitle')}</h2>
          <p className="text-stone-600 font-bold text-[14.5px] leading-relaxed">{t('accountability.accreditationText')}</p>
        </div>
        <div className="bg-sand-50 border border-sand-200 p-8 rounded-3xl space-y-4">
          <h2 className="text-xl font-black text-ocean-900 mb-2">{t('accountability.auditTitle')}</h2>
          <p className="text-stone-600 font-bold text-[14.5px] leading-relaxed">{t('accountability.auditText')}</p>
        </div>
        <div className="space-y-6">
          <h2 className="text-2xl font-black text-ocean-900">{t('accountability.financialTitle')}</h2>
          <p className="text-stone-600 font-bold text-[14.5px] leading-relaxed">{t('accountability.financialText')}</p>
          <div className="divide-y divide-sand-200">
            {docs.map((doc, idx) => (
              <div key={idx} className="py-4 flex flex-wrap justify-between items-center gap-2 first:pt-0 last:pb-0">
                <span className="font-bold text-ocean-900">{doc}</span>
                <button onClick={() => navigate('/contact')} className="bg-ocean-500 hover:bg-ocean-700 text-white px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider">{t('accountability.requestCopy')}</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
