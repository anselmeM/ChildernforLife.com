import { useState } from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';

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

  const inputClass = 'w-full border border-sand-200 rounded-xl px-3.5 py-2.5 text-xs font-bold focus:outline-none focus:border-ocean-700 bg-white';

  return (
    <div className="bg-white border border-sand-200 rounded-3xl p-6 shadow-sm space-y-4">
      <div className="flex items-start gap-2.5">
        <span className="w-8 h-8 bg-ocean-700/10 text-ocean-700 rounded-full flex items-center justify-center shrink-0">
          <Briefcase className="w-4 h-4" />
        </span>
        <div>
          <h4 className="text-[12.5px] uppercase font-black text-ocean-700 tracking-wider">{t('matching.title')}</h4>
          <p className="text-stone-600 font-medium text-[11px] leading-relaxed mt-1">
            {t('matching.intro')}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3" noValidate>
        <div>
          <label htmlFor="matching-name" className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">{t('matching.nameLabel')}</label>
          <input id="matching-name" name="employeeName" type="text" autoComplete="name" value={form.employeeName} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
        <div>
          <label htmlFor="matching-email" className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">{t('matching.emailLabel')}</label>
          <input id="matching-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
        <div>
          <label htmlFor="matching-company" className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">{t('matching.companyLabel')}</label>
          <input id="matching-company" name="company" type="text" autoComplete="organization" value={form.company} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
        <div>
          <label htmlFor="matching-amount" className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">{t('forms.amountOptional')}</label>
          <input id="matching-amount" name="amount" type="text" placeholder={t('forms.amountPlaceholder')} value={form.amount} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>
        <div>
          <label htmlFor="matching-note" className="block text-[10px] font-black text-stone-400 uppercase tracking-widest mb-1">{t('forms.noteOptional')}</label>
          <textarea id="matching-note" name="note" rows={2} value={form.note} onChange={handleChange} disabled={status === 'submitting'} className={inputClass} />
        </div>

        <button
          type="submit"
          disabled={status === 'submitting'}
          className="w-full border border-ocean-700 text-ocean-700 font-extrabold text-xs py-3 rounded-xl hover:bg-ocean-700 hover:text-white transition-colors uppercase tracking-wider disabled:opacity-60"
        >
          {status === 'submitting' ? t('forms.submitting') : t('matching.submitButton')}
        </button>

        <p role="status" aria-live="polite" className="text-[11px] font-bold min-h-4">
          {status === 'success' && (
            <span className="inline-flex items-center gap-1 text-success-600">
              <CheckCircle2 className="w-3.5 h-3.5" /> {t('matching.success')}
            </span>
          )}
          {status === 'error' && <span className="text-danger-600">{errorMessage}</span>}
        </p>
      </form>
    </div>
  );
}
