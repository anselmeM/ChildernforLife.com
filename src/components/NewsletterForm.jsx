import { useState } from 'react';
import { useI18n } from '../i18n/useI18n';
import { NEWSLETTER_EMAIL_RE, subscribeToNewsletter } from '../lib/newsletter';
import Button from './ui/Button';

export default function NewsletterForm() {
  const { t } = useI18n();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!NEWSLETTER_EMAIL_RE.test(trimmed)) {
      setErrorMessage(t('forms.errorEmail'));
      setStatus('error');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const result = await subscribeToNewsletter({ email: trimmed });

    if (result.ok) {
      setStatus('success');
      setEmail('');
    } else {
      setStatus('error');
      setErrorMessage(result.errorKey ? t(result.errorKey) : result.error);
    }
  };

  const isInvalid = status === 'error';

  return (
    <div className="border-t border-sand-50/15 pt-10 pb-2 mb-12">
      <h3 className="font-lora text-2xl font-semibold text-white mb-2">{t('footer.newsletterTitle')}</h3>
      <p className="text-sm text-sand-100 mb-6 max-w-md">
        {t('footer.newsletterSub')}
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-lg" noValidate>
        <label htmlFor="newsletter-email" className="sr-only">{t('footer.emailLabel')}</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t('footer.newsletterPlaceholder')}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (isInvalid) setStatus('idle');
          }}
          disabled={status === 'submitting'}
          aria-invalid={isInvalid}
          className="flex-1 min-w-0 px-3.5 py-2.5 rounded-control bg-transparent border border-sand-50/30 text-white placeholder:text-sand-100/60 focus:outline-none focus:border-sand-50 disabled:opacity-60"
        />
        <Button
          type="submit"
          variant="primary"
          disabled={status === 'submitting' || !email.trim()}
          className="shrink-0"
        >
          {status === 'submitting' ? t('footer.subscribing') : t('footer.subscribe')}
        </Button>
      </form>

      <p role="status" aria-live="polite" className="mt-3 text-sm min-h-5">
        {status === 'success' && (
          <span className="text-success-300">{t('footer.thanks')}</span>
        )}
        {status === 'error' && <span className="text-danger-300">{errorMessage}</span>}
      </p>
    </div>
  );
}
