import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import communityCare from '../../assets/community_care.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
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
          <div className="bg-success-50 border border-success-200 rounded-3xl p-10 text-center space-y-4">
            <div className="w-16 h-16 bg-success-100 rounded-full flex items-center justify-center mx-auto">
              <Send size={28} className="text-success-700" />
            </div>
            <h2 className="text-2xl font-black text-ocean-900">{t('contact.sentTitle')}</h2>
            <p className="text-stone-600 font-semibold">{t('contact.sentBody')}</p>
            <button onClick={() => navigate('/')} className="bg-ocean-700 text-white font-extrabold py-4 px-8 rounded-full hover:bg-ocean-800 uppercase text-xs tracking-wider mt-4">
              {t('common.backToHome')}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 bg-sand-50 border border-sand-200 p-8 rounded-3xl shadow-sm">
            {status === 'error' && (
              <div className="bg-danger-50 border border-danger-200 rounded-2xl p-4 text-center">
                <p className="text-danger-600 font-bold text-sm">{t('contact.error')}</p>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-firstname" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('contact.firstName')}</label>
                <input id="contact-firstname" required type="text" name="firstName" value={form.firstName} onChange={handleChange} className="w-full border border-sand-200 rounded-lg px-4 py-3 font-semibold focus:outline-none focus:border-ocean-700" />
              </div>
              <div>
                <label htmlFor="contact-lastname" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('contact.lastName')}</label>
                <input id="contact-lastname" required type="text" name="lastName" value={form.lastName} onChange={handleChange} className="w-full border border-sand-200 rounded-lg px-4 py-3 font-semibold focus:outline-none focus:border-ocean-700" />
              </div>
            </div>
            <div>
              <label htmlFor="contact-email" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('contact.email')}</label>
              <input id="contact-email" required type="email" name="email" value={form.email} onChange={handleChange} className="w-full border border-sand-200 rounded-lg px-4 py-3 font-semibold focus:outline-none focus:border-ocean-700" />
            </div>
            <div>
              <label htmlFor="contact-subject" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('contact.subject')}</label>
              <input id="contact-subject" type="text" name="subject" value={form.subject} onChange={handleChange} className="w-full border border-sand-200 rounded-lg px-4 py-3 font-semibold focus:outline-none focus:border-ocean-700" />
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('contact.message')}</label>
              <textarea id="contact-message" rows="5" name="message" value={form.message} onChange={handleChange} className="w-full border border-sand-200 rounded-lg px-4 py-3 font-semibold focus:outline-none focus:border-ocean-700"></textarea>
            </div>
            <button type="submit" disabled={status === 'sending'} className="w-full bg-ember-600 text-white font-extrabold py-4 rounded-xl hover:bg-ember-700 uppercase text-sm tracking-wider shadow-sm transition-colors disabled:opacity-50 flex items-center justify-center gap-2">
              <Mail size={18} />
              {status === 'sending' ? t('contact.sending') : t('contact.send')}
            </button>
          </form>
        )}
      </section>

      <section className="pb-12 sm:pb-20 lg:pb-24 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-sand-50 border border-sand-200 rounded-3xl p-8">
            <h2 className="text-xs font-black text-ocean-700 uppercase tracking-widest mb-3">{t('contact.africa')}</h2>
            <p className="text-sm font-semibold text-stone-600 leading-relaxed">
              9 Dagoni Street, Mbweni JKT<br />
              Kinondoni District<br />
              Dar es Salaam, Tanzania
            </p>
            <p className="text-sm font-semibold text-stone-600 mt-4">
              +255-763-205-703<br />
              +255-752-699-815
            </p>
          </div>
          <div className="bg-sand-50 border border-sand-200 rounded-3xl p-8">
            <h2 className="text-xs font-black text-ocean-700 uppercase tracking-widest mb-3">{t('contact.northAmerica')}</h2>
            <p className="text-sm font-semibold text-stone-600 leading-relaxed">
              1803 County Road 101 North, Apt 216<br />
              Plymouth, MN 55447
            </p>
            <p className="text-sm font-semibold text-stone-600 mt-4">info@childrenforlife.com</p>
          </div>
        </div>
      </section>
    </div>
  );
}
