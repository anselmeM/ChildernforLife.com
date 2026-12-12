import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Leaf, ShieldCheck } from 'lucide-react';
import NewsletterForm from './NewsletterForm';
import LanguageSwitcher from './LanguageSwitcher';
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

export default function Footer() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <footer className="bg-[#007b9e] text-white pt-24 pb-12 border-t-[12px] border-[#005c7a]" role="contentinfo" aria-label="Footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer sections */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-20">
          
          <div>
            <h2 className="font-lora font-extrabold mb-6 uppercase tracking-wider text-[13.5px] text-[#e0f2fe]">{t('footer.takeAction')}</h2>
            <ul className="space-y-4 text-[14.5px] font-bold text-blue-50/90">
              <li><button onClick={() => navigate('/volunteer')} className="hover:underline hover:text-white transition-all text-left">{t('footer.becomeVolunteer')}</button></li>
              <li><button onClick={() => navigate('/donate')} className="hover:underline hover:text-white transition-all text-left">{t('footer.donate')}</button></li>
              <li><button onClick={() => navigate('/about/careers')} className="hover:underline hover:text-white transition-all text-left">{t('footer.careers')}</button></li>
            </ul>
          </div>

          <div>
            <h2 className="font-lora font-extrabold mb-6 uppercase tracking-wider text-[13.5px] text-[#e0f2fe]">{t('footer.stayInformed')}</h2>
            <ul className="space-y-4 text-[14.5px] font-bold text-blue-50/90">
              <li><button onClick={() => navigate('/programs/strategic')} className="hover:underline hover:text-white transition-all text-left">{t('footer.strategicPlan')}</button></li>
              <li><button onClick={() => navigate('/impact-stories')} className="hover:underline hover:text-white transition-all text-left">{t('footer.stories')}</button></li>
              <li><button onClick={() => navigate('/news')} className="hover:underline hover:text-white transition-all text-left">{t('footer.news')}</button></li>
              <li><button onClick={() => navigate('/publications')} className="hover:underline hover:text-white transition-all text-left">{t('footer.publications')}</button></li>
              <li><button onClick={() => navigate('/supporters')} className="hover:underline hover:text-white transition-all text-left">Wall of Support</button></li>
            </ul>
          </div>

          <div>
            <h2 className="font-lora font-extrabold mb-6 uppercase tracking-wider text-[13.5px] text-[#e0f2fe]">{t('footer.connect')}</h2>
            <ul className="space-y-4 text-[14.5px] font-bold text-blue-50/90 mb-8">
              <li><button onClick={() => navigate('/contact')} className="hover:underline hover:text-white transition-all">{t('footer.contactUs')}</button></li>
              <li><button onClick={() => navigate('/about/team')} className="hover:underline hover:text-white transition-all text-left">{t('footer.meetLeadership')}</button></li>
              <li><button onClick={() => navigate('/publications')} className="hover:underline hover:text-white transition-all">{t('footer.mediaRoom')}</button></li>
            </ul>
            <div className="text-[13px] text-blue-100/80 space-y-2 font-semibold">
              <p>9 Dagoni Street, Mbweni JKT</p>
              <p>Kinondoni District,</p>
              <p>Dar es Salaam, Tanzania</p>
              <p>Call us: +255-763-205-703</p>
              <p>Or: +255-752-699-815</p>
              <p>Email: info@Childrenforlife.com</p>
            </div>
          </div>

          <div className="flex flex-col items-start md:items-end space-y-8">
            <div className="flex space-x-5 text-white/95">
              <a href="https://www.facebook.com/Childrenforlife" target="_blank" rel="noopener noreferrer" aria-label="Children for Life on Facebook" className="hover:text-[#ffc72c] transition-colors"><FacebookIcon className="w-6 h-6 hover:scale-110 transition-transform duration-200" /></a>
              <a href="https://x.com/cfl_4everychild" target="_blank" rel="noopener noreferrer" aria-label="Children for Life on X" className="hover:text-[#ffc72c] transition-colors"><XIcon className="w-6 h-6 hover:scale-110 transition-transform duration-200" /></a>
              <a href="https://www.instagram.com/childrenforlifeorg" target="_blank" rel="noopener noreferrer" aria-label="Children for Life on Instagram" className="hover:text-[#ffc72c] transition-colors"><InstagramIcon className="w-6 h-6 hover:scale-110 transition-transform duration-200" /></a>
              <a href="https://www.linkedin.com/company/childrenforlife/" target="_blank" rel="noopener noreferrer" aria-label="Children for Life on LinkedIn" className="hover:text-[#ffc72c] transition-colors"><LinkedinIcon className="w-6 h-6 hover:scale-110 transition-transform duration-200" /></a>
              <a href="https://www.youtube.com/@ChildrenforLife" target="_blank" rel="noopener noreferrer" aria-label="Children for Life on YouTube" className="hover:text-[#ffc72c] transition-colors"><YoutubeIcon className="w-6 h-6 hover:scale-110 transition-transform duration-200" /></a>
            </div>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/donate')}
                className="bg-[#ffc72c] text-black font-extrabold px-8 py-4 rounded-full flex items-center hover:bg-[#eebb22] text-[13px] uppercase tracking-wider transition-all duration-300 transform hover:-translate-y-0.5 shadow-md"
              >
                <Heart className="w-5 h-5 mr-2.5 fill-black stroke-black" /> {t('footer.donateNow')}
              </button>
              <div className="w-11 h-11 flex items-center justify-center bg-white/20 rounded-full border border-white/30 backdrop-blur-sm hover:scale-105 transition-transform duration-200">
                <Leaf className="w-5 h-5 text-white" />
              </div>
            </div>
            
            <div className="flex items-center space-x-3 mt-2">
               <div className="px-4 py-2 bg-white/10 rounded-lg border border-white/20 flex items-center space-x-2 text-[11px] uppercase font-black tracking-widest text-blue-100 shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-white" />
                  <span>{t('footer.accredited')}</span>
               </div>
            </div>
          </div>

        </div>

        {/* Newsletter signup */}
        <NewsletterForm />

        {/* Bottom copyright section */}
        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-[13px] text-blue-100/70">
          <div className="flex items-center space-x-3.5 mb-4 md:mb-0">
             <Leaf className="w-7 h-7 text-white/95" />
             <div>
                <p className="font-bold text-white">{t('footer.registration')}</p>
                <p className="font-medium">11883 4184 RR0001</p>
             </div>
          </div>
          <div className="flex items-center gap-6">
            <LanguageSwitcher />
            <div className="text-center md:text-right space-y-2 font-bold text-blue-100/80">
              <p>© 2015-2026 by Children for Life. All rights reserved.</p>
              {/* Privacy/legal pages don't exist yet — plain text until they do */}
              <p className="font-semibold text-blue-100/60">
                <span>{t('footer.privacy')}</span> | <span>{t('footer.legal')}</span>
              </p>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}
