import { useState } from 'react';
import { useI18n } from '../i18n/useI18n';
import Button from './ui/Button';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function MatchingGiftForm() {
  const { t } = useI18n();
  const [form, setForm] = useState({ employeeName: '', email: '', company: '', amount: '', note: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { employeeName, email, company } = form;

    if (!employeeName.trim()) {
      setErrorMessage(t('forms.errorName'));
      setStatus('error');
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setErrorMessage(t('forms.errorWorkEmail'));
      setStatus('error');
      return;
    }
    if (!company.trim()) {
      setErrorMessage(t('forms.errorEmployer'));
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/matching-gift', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus('success');
        setForm({ employeeName: '', email: '', company: '', amount: '', note: '' });
      } else {
        setStatus('error');
        setErrorMessage(data.error || t('forms.errorSubmit'));
      }
    } catch {
      setStatus('error');
      setErrorMessage(t('forms.errorSubmitLater'));
    }
  };

  const inputClass = 'w-full border border-sand-200 rounded-control px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-ocean-900 bg-white';

  return (
    <div className="bg-white border border-sand-200 rounded-panel p-6 space-y-4">
      <div>
        <h3 className="font-lora text-lg font-semibold text-ocean-900 mb-1">{t('matching.title')}</h3>
        <p className="text-sm text-stone-600 leading-relaxed">
          {t('matching.intro')}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <div>
          <label htmlFor="matching-name" className="block text-eyebrow font-semibold text-stone-600 mb-1">{t('matching.nameLabel')}</label>
          <input id="matching-name" name="employeeName" type="text" autoComplete="name" value={form.employeeName} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
        <div>
          <label htmlFor="matching-email" className="block text-eyebrow font-semibold text-stone-600 mb-1">{t('matching.emailLabel')}</label>
          <input id="matching-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
        <div>
          <label htmlFor="matching-company" className="block text-eyebrow font-semibold text-stone-600 mb-1">{t('matching.companyLabel')}</label>
          <input id="matching-company" name="company" type="text" autoComplete="organization" value={form.company} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
        <div>
          <label htmlFor="matching-amount" className="block text-eyebrow font-semibold text-stone-600 mb-1">{t('forms.amountOptional')}</label>
          <input id="matching-amount" name="amount" type="text" placeholder={t('forms.amountPlaceholder')} value={form.amount} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
        <div>
          <label htmlFor="matching-note" className="block text-eyebrow font-semibold text-stone-600 mb-1">{t('forms.noteOptional')}</label>
          <textarea id="matching-note" name="note" rows={2} value={form.note} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>

        <Button type="submit" variant="secondary" disabled={status === 'submitting'} className="w-full">
          {status === 'submitting' ? t('forms.submitting') : t('matching.submitButton')}
        </Button>

        <p role="status" aria-live="polite" className="text-xs font-medium min-h-4">
          {status === 'success' && <span className="text-success-700">{t('matching.success')}</span>}
          {status === 'error' && <span className="text-danger-600">{errorMessage}</span>}
        </p>
      </form>
    </div>
  );
}
