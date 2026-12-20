import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import giftHandover from '../../assets/gift_handover.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

export default function TributeGifts() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [form, setForm] = useState({ honoree: '', recipientName: '', recipientEmail: '' });

  const inputClass =
    'w-full border border-sand-200 rounded-control px-3.5 py-2.5 text-sm font-medium bg-white focus:outline-none focus:border-ocean-900';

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
      <PageHero
        image={giftHandover}
        eyebrow={t('tribute.eyebrow')}
        title={t('tribute.title')}
        lede={t('tribute.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto space-y-8">
          <p className="text-lede text-stone-600 font-medium leading-relaxed text-center">{t('tribute.intro')}</p>
          <form onSubmit={handleSubmit} className="space-y-6 bg-sand-50 border border-sand-200 p-6 sm:p-8 rounded-panel">
            <div>
              <label htmlFor="tribute-honoree" className="block text-eyebrow font-semibold text-stone-600 mb-2">
                {t('tribute.honoreeLabel')}
              </label>
              <input
                id="tribute-honoree"
                name="honoree"
                required
                type="text"
                placeholder={t('tribute.honoreePlaceholder')}
                value={form.honoree}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="tribute-recipient-name" className="block text-eyebrow font-semibold text-stone-600 mb-2">
                {t('tribute.notifyLabel')}
              </label>
              <input
                id="tribute-recipient-name"
                name="recipientName"
                required
                type="text"
                placeholder={t('tribute.recipientPlaceholder')}
                value={form.recipientName}
                onChange={handleChange}
                className={`${inputClass} mb-3`}
              />
              <input
                id="tribute-recipient-email"
                name="recipientEmail"
                required
                type="email"
                placeholder={t('tribute.emailPlaceholder')}
                aria-label={t('tribute.emailPlaceholder')}
                value={form.recipientEmail}
                onChange={handleChange}
                className={inputClass}
              />
            </div>
            <Button type="submit" variant="primary" size="lg" className="w-full">{t('tribute.submit')}</Button>
          </form>
        </div>
      </section>
    </div>
  );
}
