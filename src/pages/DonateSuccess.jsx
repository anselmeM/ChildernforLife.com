import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ShieldCheck, Settings } from 'lucide-react';
import PageSEO from '../components/PageSEO';
import { useI18n } from '../i18n/useI18n';

const SESSION_ID_RE = /^cs_(test|live)_[A-Za-z0-9]+$/;

// The server is the only thing that can confirm a payment, so the copy follows
// what it tells us:
//   checking    — the receipt request is in flight
//   verified    — /api/send-receipt accepted the session as paid (it reads the
//                 amount and email straight from Stripe, never from the client)
//   unverified  — Stripe says it is not paid yet (delayed method, or a stale link)
//   unconfirmed — we could not reach the server; say so instead of claiming success
const COPY = {
  checking: { headingKey: 'success.checkingHeading', bodyKey: 'success.checkingBody', tone: 'green' },
  verified: { headingKey: 'success.verifiedHeading', bodyKey: 'success.verifiedBody', tone: 'green' },
  unconfirmed: { headingKey: 'success.unconfirmedHeading', bodyKey: 'success.unconfirmedBody', tone: 'yellow' },
  unverified: { headingKey: 'success.unverifiedHeading', bodyKey: 'success.unverifiedBody', tone: 'yellow' },
};

export default function DonateSuccess() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');

  const [verification, setVerification] = useState('checking');
  const [portal, setPortal] = useState({ state: 'idle', showManage: false });

  useEffect(() => {
    if (!sessionId) return;
    window.scrollTo(0, 0);

    if (!SESSION_ID_RE.test(sessionId)) return;

    let cancelled = false;

    // Asking for the receipt is also the payment check: it succeeds only for a
    // paid session. Never block the thank-you page on it.
    (async () => {
      try {
        const res = await fetch('/api/send-receipt', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ session_id: sessionId }),
        });
        if (cancelled) return;
        if (res.ok) setVerification('verified');
        else if (res.status === 400) setVerification('unverified');
        else setVerification('unconfirmed');
      } catch {
        if (!cancelled) setVerification('unconfirmed');
      }
    })();

    // Read-only probe: no billing-portal session is created until the donor
    // asks for one, so opening (or forwarding) this URL costs nothing.
    (async () => {
      try {
        const res = await fetch('/api/create-portal-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ session_id: sessionId, intent: 'check' }),
        });
        const data = await res.json().catch(() => ({}));
        if (!cancelled && res.ok && data.hasActiveSubscription) {
          setPortal((p) => ({ ...p, showManage: true }));
        }
      } catch {
        // Non-fatal: the portal button just stays hidden.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const openPortal = async () => {
    setPortal((p) => ({ ...p, state: 'loading' }));
    try {
      // Mint the portal session on demand — they are short-lived.
      const res = await fetch('/api/create-portal-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: sessionId }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.url) throw new Error('portal unavailable');
      window.location.assign(data.url);
    } catch {
      setPortal((p) => ({ ...p, state: 'error' }));
    }
  };

  if (!sessionId) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-sand-50 px-4">
        <PageSEO title={t('seo.success.title')} description={t('seo.success.description')} path="/donate/success" />
        <div className="max-w-md w-full bg-white p-10 rounded-feature shadow-lg text-center border border-sand-100">
          <div className="w-20 h-20 bg-warning-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-warning-100">
            <ShieldCheck className="text-warning-600 w-10 h-10" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-ocean-900 mb-4">{t('success.noSessionTitle')}</h2>
          <p className="text-stone-600 mb-8 leading-relaxed font-medium">{t('success.noSessionBody')}</p>
          <button onClick={() => navigate('/')} className="bg-ocean-700 text-white px-8 py-3 rounded-full font-bold hover:bg-ocean-800 text-xs uppercase tracking-widest">
            {t('common.backToHome')}
          </button>
        </div>
      </div>
    );
  }

  const copy = COPY[verification];
  const isConfirmed = copy.tone === 'green';

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-sand-50 px-4">
      <PageSEO title={t('seo.success.title')} description={t('seo.success.description')} path="/donate/success" />
      <div className="max-w-md w-full bg-white p-10 rounded-feature shadow-lg text-center border border-sand-100">
        <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 border ${
          isConfirmed ? 'bg-success-50 border-success-100' : 'bg-warning-50 border-warning-100'
        }`}>
          <ShieldCheck className={`w-10 h-10 ${isConfirmed ? 'text-success-700' : 'text-warning-800'}`} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-ocean-900 mb-4">{t(copy.headingKey)}</h2>
        <p className="text-stone-600 mb-8 leading-relaxed font-medium" role="status" aria-live="polite">
          {t(copy.bodyKey)}
        </p>
        {portal.showManage && (
          <button
            onClick={openPortal}
            disabled={portal.state === 'loading'}
            className="mb-3 w-full flex items-center justify-center gap-2 border border-ocean-700 text-ocean-700 px-8 py-3 rounded-full font-bold hover:bg-ocean-700 hover:text-white text-xs uppercase tracking-widest transition-colors disabled:opacity-50"
          >
            <Settings className="w-4 h-4" />
            {portal.state === 'loading' ? t('success.opening') : t('success.manageGift')}
          </button>
        )}
        {portal.state === 'error' && (
          <p className="text-xs text-danger-600 mb-3" role="alert">{t('success.portalError')}</p>
        )}
        <div className="flex flex-col space-y-3">
          <button onClick={() => navigate('/')} className="bg-ocean-700 text-white px-8 py-3 rounded-full font-bold hover:bg-ocean-800 text-xs uppercase tracking-widest">
            {t('common.backToHome')}
          </button>
          <button onClick={() => navigate('/impact-stories')} className="border border-ocean-700 text-ocean-700 px-8 py-3 rounded-full font-bold hover:bg-ocean-700 hover:text-white text-xs uppercase tracking-widest transition-colors">
            {t('success.seeImpact')}
          </button>
        </div>
      </div>
    </div>
  );
}
