import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { OPENINGS, POSITION_OPTIONS } from '../data/openings';
import { useI18n } from '../i18n/useI18n';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function CareerApplyForm({ initialPosition = POSITION_OPTIONS[POSITION_OPTIONS.length - 1] }) {
  const { t } = useI18n();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', position: initialPosition, note: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  // Option values stay the canonical English titles (they are what the API
  // expects and what Careers' Apply buttons pass in); labels localise.
  const positionOptions = [
    ...OPENINGS.map((job) => ({ value: job.title, label: t(job.titleKey) })),
    { value: 'General application', label: t('career.generalApplication') },
  ];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { firstName, lastName, email } = form;

    if (!firstName.trim() || !lastName.trim()) {
      setErrorMessage(t('forms.errorFullName'));
      setStatus('error');
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setErrorMessage(t('forms.errorEmail'));
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/career-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus('success');
        setForm({ firstName: '', lastName: '', email: '', position: form.position, note: '' });
      } else {
        setStatus('error');
        setErrorMessage(data.error || t('forms.errorSubmit'));
      }
    } catch {
      setStatus('error');
      setErrorMessage(t('forms.errorSubmitLater'));
    }
  };

  const inputClass = 'w-full border border-sand-200 rounded-lg px-4 py-3 font-semibold focus:outline-none focus:border-ocean-700';

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-sand-50 border border-sand-200 rounded-3xl p-8 shadow-sm" noValidate>
      <h3 className="text-xl font-black text-ocean-900">{t('career.title')}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="career-firstname" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('forms.firstName')}</label>
          <input id="career-firstname" name="firstName" type="text" autoComplete="given-name" value={form.firstName} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
        <div>
          <label htmlFor="career-lastname" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('forms.lastName')}</label>
          <input id="career-lastname" name="lastName" type="text" autoComplete="family-name" value={form.lastName} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="career-email" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('forms.emailAddress')}</label>
        <input id="career-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
      </div>
      <div>
        <label htmlFor="career-position" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('career.positionLabel')}</label>
        <select id="career-position" name="position" value={form.position} onChange={handleChange} disabled={status === 'submitting'} className={`${inputClass} bg-white`}>
          {positionOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="career-note" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('career.coverNote')}</label>
        <textarea id="career-note" name="note" rows={4} value={form.note} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-ocean-700 hover:bg-ocean-800 text-white font-extrabold py-4 rounded-xl uppercase text-sm tracking-wider shadow-sm transition-colors disabled:opacity-60"
      >
        {status === 'submitting' ? t('forms.submitting') : t('forms.submitApplication')}
      </button>

      <p role="status" aria-live="polite" className="text-sm font-bold min-h-5">
        {status === 'success' && (
          <span className="inline-flex items-center gap-1.5 text-success-700">
            <CheckCircle2 className="w-4 h-4" /> {t('career.success')}
          </span>
        )}
        {status === 'error' && <span className="text-danger-600">{errorMessage}</span>}
      </p>
    </form>
  );
}
