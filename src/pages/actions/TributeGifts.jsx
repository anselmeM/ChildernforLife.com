import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import ugirlsGraduation from '../../assets/ugirls_graduation.jpg';
import PageSEO from '../../components/PageSEO';
import { useI18n } from '../../i18n/useI18n';

export default function TributeGifts() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [form, setForm] = useState({ honoree: '', recipientName: '', recipientEmail: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Carry the tribute details into the donation so the gift isn't lost.
    navigate('/donate', { state: { tribute: form } });
  };

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.tribute.title')} description={t('seo.tribute.description')} path="/tribute-gifts" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${ugirlsGraduation})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-maize-400 hover:text-maize-500 font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> {t('common.backToHome')}
          </button>
          <span className="text-[13px] font-black text-maize-400 uppercase tracking-widest mb-3 block">{t('tribute.eyebrow')}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">{t('tribute.title')}</h1>
          <p className="text-base md:text-lg text-sand-100 font-bold max-w-2xl leading-relaxed">{t('tribute.subtitle')}</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto space-y-8">
          <p className="text-stone-600 text-lg font-medium leading-relaxed text-center">{t('tribute.intro')}</p>
          <form onSubmit={handleSubmit} className="space-y-6 bg-sand-50 border border-sand-200 p-8 rounded-3xl">
            <div>
              <label htmlFor="tribute-honoree" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('tribute.honoreeLabel')}</label>
              <input id="tribute-honoree" name="honoree" required type="text" placeholder={t('tribute.honoreePlaceholder')} value={form.honoree} onChange={handleChange} className="w-full border border-sand-200 rounded-lg px-4 py-3 font-semibold focus:outline-none focus:border-ocean-700" />
            </div>
            <div>
              <label htmlFor="tribute-recipient-name" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('tribute.notifyLabel')}</label>
              <input id="tribute-recipient-name" name="recipientName" required type="text" placeholder={t('tribute.recipientPlaceholder')} value={form.recipientName} onChange={handleChange} className="w-full border border-sand-200 rounded-lg px-4 py-3 font-semibold focus:outline-none focus:border-ocean-700 mb-3" />
              <input id="tribute-recipient-email" name="recipientEmail" required type="email" placeholder={t('tribute.emailPlaceholder')} aria-label={t('tribute.emailPlaceholder')} value={form.recipientEmail} onChange={handleChange} className="w-full border border-sand-200 rounded-lg px-4 py-3 font-semibold focus:outline-none focus:border-ocean-700" />
            </div>
            <button type="submit" className="w-full bg-ember-600 text-white font-extrabold py-4 rounded-xl hover:bg-ember-700 uppercase text-sm tracking-wider transition-colors shadow-sm">{t('tribute.submit')}</button>
          </form>
        </div>
      </section>
    </div>
  );
}
