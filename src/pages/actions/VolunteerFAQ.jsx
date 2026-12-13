import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import cleanEnergy from '../../assets/clean_energy.jpg';
import PageSEO from '../../components/PageSEO';
import { useI18n } from '../../i18n/useI18n';

export default function VolunteerFAQ() {
  const navigate = useNavigate();
  const { t } = useI18n();

  const faqs = [
    { q: t('volunteerFaq.q1'), a: t('volunteerFaq.a1') },
    { q: t('volunteerFaq.q2'), a: t('volunteerFaq.a2') },
    { q: t('volunteerFaq.q3'), a: t('volunteerFaq.a3') },
    { q: t('volunteerFaq.q4'), a: t('volunteerFaq.a4') }
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO
        title={t('seo.volunteerFaq.title')}
        description={t('seo.volunteerFaq.description')}
        path="/volunteer-faq"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: { '@type': 'Answer', text: faq.a },
          })),
        }}
      />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${cleanEnergy})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-maize-400 hover:text-maize-500 font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> {t('common.backToHome')}
          </button>
          <span className="text-[13px] font-black text-maize-400 uppercase tracking-widest mb-3 block">{t('nav.takeAction')}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">{t('volunteerFaq.title')}</h1>
          <p className="text-base md:text-lg text-sand-100 font-bold max-w-2xl leading-relaxed">{t('volunteerFaq.subtitle')}</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-6">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-sand-200 pb-6">
              <h2 className="text-lg font-black text-ocean-900 mb-3 flex items-center">
                <span className="text-ocean-700 mr-2">Q:</span> {faq.q}
              </h2>
              <p className="text-stone-600 font-semibold text-[14.5px] leading-relaxed pl-6">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
