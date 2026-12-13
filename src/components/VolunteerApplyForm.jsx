import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Values stay the canonical English strings the API expects; labels localise.
const EXPERTISE_OPTIONS = [
  { value: 'Education & Literacy', labelKey: 'volunteerForm.expertise1' },
  { value: 'Healthcare & Sanitation (WASH)', labelKey: 'volunteerForm.expertise2' },
  { value: 'Renewable Energy & Technology', labelKey: 'volunteerForm.expertise3' },
  { value: 'Sustainable Agriculture', labelKey: 'volunteerForm.expertise4' },
  { value: 'Other / Administration', labelKey: 'volunteerForm.expertise5' },
];

export default function VolunteerApplyForm() {
  const { t } = useI18n();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', expertise: EXPERTISE_OPTIONS[0].value, reason: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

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
      const res = await fetch('/api/volunteer-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setStatus('success');
        setForm({ firstName: '', lastName: '', email: '', expertise: EXPERTISE_OPTIONS[0].value, reason: '' });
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
    <form onSubmit={handleSubmit} className="space-y-6 bg-sand-50 border border-sand-200 p-8 rounded-3xl shadow-sm" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="vol-firstname" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('forms.firstName')}</label>
          <input id="vol-firstname" name="firstName" type="text" autoComplete="given-name" value={form.firstName} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
        <div>
          <label htmlFor="vol-lastname" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('forms.lastName')}</label>
          <input id="vol-lastname" name="lastName" type="text" autoComplete="family-name" value={form.lastName} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
      </div>
      <div>
        <label htmlFor="vol-email" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('forms.emailAddress')}</label>
        <input id="vol-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
      </div>
      <div>
        <label htmlFor="vol-expertise" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('volunteerForm.expertiseLabel')}</label>
        <select id="vol-expertise" name="expertise" value={form.expertise} onChange={handleChange} disabled={status === 'submitting'} className={`${inputClass} bg-white`}>
          {EXPERTISE_OPTIONS.map((option) => <option key={option.value} value={option.value}>{t(option.labelKey)}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="vol-reason" className="block text-xs font-bold text-stone-600 uppercase mb-2">{t('volunteerForm.reasonLabel')}</label>
        <textarea id="vol-reason" name="reason" rows={4} value={form.reason} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
      </div>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-ember-600 text-white font-extrabold py-4 rounded-xl hover:bg-ember-700 uppercase text-sm tracking-wider shadow-sm transition-colors disabled:opacity-60"
      >
        {status === 'submitting' ? t('forms.submitting') : t('forms.submitApplication')}
      </button>

      <p role="status" aria-live="polite" className="text-sm font-bold min-h-5">
        {status === 'success' && (
          <span className="inline-flex items-center gap-1.5 text-success-600">
            <CheckCircle2 className="w-4 h-4" /> {t('volunteerForm.success')}
          </span>
        )}
        {status === 'error' && <span className="text-danger-600">{errorMessage}</span>}
      </p>
    </form>
  );
}
