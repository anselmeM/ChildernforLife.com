import { useState } from 'react';
import communityCare from '../../assets/community_care.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

export default function Contact() {
  const { t } = useI18n();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('sent');
        setForm({ firstName: '', lastName: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.contact.title')} description={t('seo.contact.description')} path="/contact" />
      <PageHero
        image={communityCare}
        eyebrow={t('contact.eyebrow')}
        title={t('contact.title')}
        lede={t('contact.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <section className="py-12 sm:py-20 lg:py-24 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {status === 'sent' ? (
          <div className="motion-status bg-success-50 border border-success-200 rounded-panel p-10 text-center space-y-4">
            <h2 className="display text-2xl text-ocean-900">{t('contact.sentTitle')}</h2>
            <p className="text-stone-600 font-medium">{t('contact.sentBody')}</p>
            <Button to="/" variant="secondary" className="mt-4">
              {t('common.backToHome')}
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 bg-white border border-sand-200 p-6 sm:p-8 rounded-panel">
            {status === 'error' && (
              <div className="bg-danger-50 border border-danger-200 rounded-panel p-4 text-center">
                <p className="text-danger-600 font-semibold text-sm">{t('contact.error')}</p>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-firstname" className="block text-eyebrow font-semibold text-stone-600 mb-2">{t('contact.firstName')}</label>
                <input id="contact-firstname" required type="text" name="firstName" value={form.firstName} onChange={handleChange} className="w-full border border-sand-200 rounded-control px-4 py-3 font-medium bg-white focus:outline-none focus:border-ocean-900" />
              </div>
              <div>
                <label htmlFor="contact-lastname" className="block text-eyebrow font-semibold text-stone-600 mb-2">{t('contact.lastName')}</label>
                <input id="contact-lastname" required type="text" name="lastName" value={form.lastName} onChange={handleChange} className="w-full border border-sand-200 rounded-control px-4 py-3 font-medium bg-white focus:outline-none focus:border-ocean-900" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-eyebrow font-semibold text-stone-600 mb-2">{t('contact.email')}</label>
              <input id="contact-email" required type="email" name="email" value={form.email} onChange={handleChange} className="w-full border border-sand-200 rounded-control px-4 py-3 font-medium bg-white focus:outline-none focus:border-ocean-900" />
            </div>
            <div>
              <label htmlFor="contact-subject" className="block text-eyebrow font-semibold text-stone-600 mb-2">{t('contact.subject')}</label>
              <input id="contact-subject" type="text" name="subject" value={form.subject} onChange={handleChange} className="w-full border border-sand-200 rounded-control px-4 py-3 font-medium bg-white focus:outline-none focus:border-ocean-900" />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-eyebrow font-semibold text-stone-600 mb-2">{t('contact.message')}</label>
              <textarea id="contact-message" rows="5" name="message" value={form.message} onChange={handleChange} className="w-full border border-sand-200 rounded-control px-4 py-3 font-medium bg-white focus:outline-none focus:border-ocean-900"></textarea>
            </div>
            <Button type="submit" variant="primary" size="lg" disabled={status === 'sending'} className="w-full">
              {status === 'sending' ? t('contact.sending') : t('contact.send')}
            </Button>
          </form>
        )}
      </section>

      <section className="pb-12 sm:pb-20 lg:pb-24 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-sand-50 border border-sand-200 rounded-panel p-6 sm:p-8">
            <h2 className="font-lora text-lg font-semibold text-ocean-900 mb-3">{t('contact.africa')}</h2>
            <p className="text-sm font-medium text-stone-600 leading-relaxed">
              9 Dagoni Street, Mbweni JKT<br />
              Kinondoni District<br />
              Dar es Salaam, Tanzania
            </p>
            <p className="text-sm font-medium text-stone-600 mt-4">
              +255-763-205-703<br />
              +255-752-699-815
            </p>
          </div>
          <div className="bg-sand-50 border border-sand-200 rounded-panel p-6 sm:p-8">
            <h2 className="font-lora text-lg font-semibold text-ocean-900 mb-3">{t('contact.northAmerica')}</h2>
            <p className="text-sm font-medium text-stone-600 leading-relaxed">
              1803 County Road 101 North, Apt 216<br />
              Plymouth, MN 55447
            </p>
            <p className="text-sm font-medium text-stone-600 mt-4">info@childrenforlife.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}
