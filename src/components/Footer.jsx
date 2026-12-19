import { Link, useLocation } from 'react-router-dom';
import { Heart, ShieldCheck } from 'lucide-react';
import NewsletterForm from './NewsletterForm';
import LanguageSwitcher from './LanguageSwitcher';
import Button from './ui/Button';
import { useI18n } from '../i18n/useI18n';

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
  </svg>
);

const XIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zm0 10.162a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const YoutubeIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" {...props}>
    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.52 3.545 12 3.545 12 3.545s-7.52 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.868.508 9.388.508 9.388.508s7.52 0 9.388-.508a3.002 3.002 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const linkClass = 'text-left hover:text-white hover:underline underline-offset-4 transition-colors';

export default function Footer() {
  const { t } = useI18n();
  const { pathname } = useLocation();
  // Home already has its own newsletter section directly above the footer.
  const showNewsletter = pathname !== '/';

  return (
    <footer className="bg-ocean-600 text-white pt-16 pb-10 border-t-[12px] border-ocean-700" role="contentinfo" aria-label="Footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top footer sections */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">

          <div>
            <h2 className="text-eyebrow font-semibold uppercase text-white mb-4">{t('footer.takeAction')}</h2>
            <ul className="space-y-3 text-body font-medium text-sand-50">
              <li><Link to="/volunteer" className={linkClass}>{t('footer.becomeVolunteer')}</Link></li>
              <li><Link to="/donate" className={linkClass}>{t('footer.donate')}</Link></li>
              <li><Link to="/about/careers" className={linkClass}>{t('footer.careers')}</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-eyebrow font-semibold uppercase text-white mb-4">{t('footer.stayInformed')}</h2>
            <ul className="space-y-3 text-body font-medium text-sand-50">
              <li><Link to="/programs/strategic" className={linkClass}>{t('footer.strategicPlan')}</Link></li>
              <li><Link to="/impact-stories" className={linkClass}>{t('footer.stories')}</Link></li>
              <li><Link to="/news" className={linkClass}>{t('footer.news')}</Link></li>
              <li><Link to="/publications" className={linkClass}>{t('footer.publications')}</Link></li>
              <li><Link to="/supporters" className={linkClass}>Wall of Support</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-eyebrow font-semibold uppercase text-white mb-4">{t('footer.connect')}</h2>
            <ul className="space-y-3 text-body font-medium text-sand-50 mb-6">
              <li><Link to="/contact" className={linkClass}>{t('footer.contactUs')}</Link></li>
              <li><Link to="/about/team" className={linkClass}>{t('footer.meetLeadership')}</Link></li>
              <li><Link to="/publications" className={linkClass}>{t('footer.mediaRoom')}</Link></li>
            </ul>
            <div className="text-body-sm text-sand-100 space-y-1.5 font-medium">
              <p>9 Dagoni Street, Mbweni JKT</p>
              <p>Kinondoni District,</p>
              <p>Dar es Salaam, Tanzania</p>
              <p>Call us: +255-763-205-703</p>
              <p>Or: +255-752-699-815</p>
              <p>Email: info@childrenforlife.com</p>
            </div>
          </div>

          <div className="flex flex-col items-start sm:col-span-2 lg:col-span-1 lg:items-end gap-6">
            <div className="flex flex-wrap gap-4 text-white/95">
              <a href="https://www.facebook.com/Childrenforlife" target="_blank" rel="noopener noreferrer" aria-label="Children for Life on Facebook" className="hover:text-maize-400 transition-colors"><FacebookIcon className="w-6 h-6 hover:scale-110 transition-transform duration-200" /></a>
              <a href="https://x.com/cfl_4everychild" target="_blank" rel="noopener noreferrer" aria-label="Children for Life on X" className="hover:text-maize-400 transition-colors"><XIcon className="w-6 h-6 hover:scale-110 transition-transform duration-200" /></a>
              <a href="https://www.instagram.com/childrenforlifeorg" target="_blank" rel="noopener noreferrer" aria-label="Children for Life on Instagram" className="hover:text-maize-400 transition-colors"><InstagramIcon className="w-6 h-6 hover:scale-110 transition-transform duration-200" /></a>
              <a href="https://www.linkedin.com/company/childrenforlife/" target="_blank" rel="noopener noreferrer" aria-label="Children for Life on LinkedIn" className="hover:text-maize-400 transition-colors"><LinkedinIcon className="w-6 h-6 hover:scale-110 transition-transform duration-200" /></a>
              <a href="https://www.youtube.com/@ChildrenforLife" target="_blank" rel="noopener noreferrer" aria-label="Children for Life on YouTube" className="hover:text-maize-400 transition-colors"><YoutubeIcon className="w-6 h-6 hover:scale-110 transition-transform duration-200" /></a>
            </div>

            <Button to="/donate" variant="accent" size="lg">
              <Heart className="w-5 h-5" aria-hidden="true" /> {t('footer.donateNow')}
            </Button>

            <div className="px-4 py-2 bg-white/10 rounded-card border border-white/20 inline-flex items-center gap-2 text-eyebrow font-semibold uppercase text-sand-50">
              <ShieldCheck className="w-5 h-5 text-white" aria-hidden="true" />
              <span>{t('footer.accredited')}</span>
            </div>
          </div>

        </div>

        {/* Newsletter signup — inner pages only (Home has its own section) */}
        {showNewsletter && <NewsletterForm />}

        {/* Bottom copyright section */}
        <div className="border-t border-white/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-body-sm text-sand-100">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-white/95" aria-hidden="true" />
            <div>
              <p className="font-semibold text-white">{t('footer.registration')}</p>
              <p className="font-medium">11883 4184 RR0001</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <LanguageSwitcher />
            <div className="text-center md:text-right space-y-1">
              <p>© 2015-2026 by Children for Life. All rights reserved.</p>
              {/* Privacy/legal pages don't exist yet — plain text until they do */}
              <p>
                <span>{t('footer.privacy')}</span> | <span>{t('footer.legal')}</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
