import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, Heart, ChevronDown, ChevronRight } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import LanguageDropdown from './LanguageDropdown';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const whatWeDoDropdownRef = useRef(null);
  const regionsDropdownRef = useRef(null);
  const takeActionDropdownRef = useRef(null);

  const hideTimer = useRef(null);

  const handleMouseEnter = (ref) => {
    if (hideTimer.current) {
      clearTimeout(hideTimer.current);
      hideTimer.current = null;
    }
    if (ref.current) {
      ref.current.style.display = 'flex';
      requestAnimationFrame(() => {
        ref.current.style.opacity = '1';
        ref.current.style.transform = 'translateY(0)';
      });
    }
  };

  const handleMouseLeave = (ref) => {
    if (ref.current) {
      ref.current.style.opacity = '0';
      ref.current.style.transform = 'translateY(8px)';
      hideTimer.current = setTimeout(() => {
        if (ref.current) {
          ref.current.style.display = 'none';
        }
      }, 200);
    }
  };

  // Keyboard access: Escape (or a click outside) closes every dropdown, and
  // clicking a trigger opens its panel (hover still works too).
  const closeAllDropdowns = () => {
    [whatWeDoDropdownRef, regionsDropdownRef, takeActionDropdownRef].forEach((ref) => {
      if (ref.current) {
        ref.current.style.display = 'none';
        ref.current.style.opacity = '0';
      }
    });
    setOpenDropdown(null);
  };

  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeAllDropdowns();
    };
    const onPointerDown = (e) => {
      if (!e.target.closest('[data-nav-dropdown]')) closeAllDropdowns();
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, []);

  const go = (path) => () => { navigate(path); };

  return (
    <nav className="bg-white sticky top-0 z-50 border-b border-sand-200 shadow-sm h-16 lg:h-36 flex flex-col justify-end relative" role="navigation" aria-label={t('nav.main')}>
    
    {/* Desktop Utility Bar — right-anchored pill that grows leftward only as
        needed so every link stays visible without spanning full width */}
    <div className="absolute top-0 right-0 w-max h-12 bg-sand-100 rounded-l-full hidden lg:flex items-center pl-8 pr-12 text-[13.5px] font-extrabold text-ocean-700 tracking-wide shadow-sm z-10">
      <div className="relative group/about py-1">
        <button className="hover:text-ocean-900 transition-colors flex items-center cursor-pointer whitespace-nowrap">
          {t('nav.about')} <ChevronDown size={13} className="ml-0.5 text-ocean-700 stroke-[2.5]" />
        </button>
        <div className="absolute left-0 mt-2 w-[240px] bg-white border border-ocean-700 rounded-xl shadow-xl p-4 hidden group-hover/about:flex group-focus-within/about:flex flex-col space-y-2.5 z-50 normal-case text-left text-[16.94px] text-ocean-700 font-bold">
          <div className="absolute top-[-12px] left-0 right-0 h-3 bg-transparent"></div>
          <button onClick={go('/about/who')} className="text-left hover:underline transition-all">{t('nav.who')}</button>
          <button onClick={go('/programs/volunteering')} className="text-left hover:underline transition-all">{t('nav.whatWeDo')}</button>
          <button onClick={go('/about/competencies')} className="text-left hover:underline transition-all">{t('nav.coreCompetencies')}</button>
          <button onClick={go('/about/team')} className="text-left hover:underline transition-all">{t('nav.team')}</button>
          <button onClick={go('/about/board')} className="text-left hover:underline transition-all">{t('nav.board')}</button>
          <button onClick={go('/about/careers')} className="text-left hover:underline transition-all">{t('nav.careers')}</button>
        </div>
      </div>
      <span className="text-sand-200 px-3.5">|</span>
      <button onClick={go('/impact-stories')} className="hover:text-ocean-900 transition-colors whitespace-nowrap">{t('nav.impactStories')}</button>
      <span className="text-sand-200 px-3.5">|</span>
      <button onClick={go('/news')} className="hover:text-ocean-900 transition-colors">{t('nav.news')}</button>
      <span className="text-sand-200 px-3.5">|</span>
      <button onClick={go('/publications')} className="hover:text-ocean-900 transition-colors">{t('nav.publications')}</button>
      <span className="text-sand-200 px-3.5">|</span>
      <button onClick={go('/accountability')} className="hover:text-ocean-900 transition-colors">{t('nav.accountability')}</button>
      <span className="text-sand-200 px-3.5">|</span>
      <LanguageDropdown />
    </div>

    {/* Main Nav Bar Container */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-2 lg:pb-4">
      <div className="flex justify-between items-center h-16 lg:h-20">
        
        {/* Logo */}
        <div 
          className="flex items-center cursor-pointer group" 
          onClick={() => navigate('/')}
        >
          <div className="flex items-center space-x-1 sm:space-x-2">
            <span className="text-xl sm:text-3xl lg:text-4xl font-black text-ocean-700 tracking-tight">Children</span>
            <span className="text-sm sm:text-lg lg:text-2xl font-light text-stone-600 mt-0.5 lg:mt-1.5">for Life</span>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-10">
          <div className="flex space-x-8 text-[15.5px] font-black text-ocean-900 tracking-wide uppercase">
            {/* What We Do Dropdown */}
            <div 
              className="relative py-2"
              data-nav-dropdown
              onMouseEnter={() => { handleMouseEnter(whatWeDoDropdownRef); setOpenDropdown('what'); }}
              onMouseLeave={() => handleMouseLeave(whatWeDoDropdownRef)}
            >
              <button type="button" aria-haspopup="true" aria-expanded={openDropdown === 'what'} onClick={() => { handleMouseEnter(whatWeDoDropdownRef); setOpenDropdown('what'); }} className="hover:text-ocean-700 transition-colors flex items-center cursor-pointer">
                {t('nav.whatWeDo')} <span className="text-[11px] ml-1.5 text-stone-600">▼</span>
              </button>
              
              <div 
                ref={whatWeDoDropdownRef}
                style={{ display: 'none', opacity: 0, transform: 'translateY(8px)' }}
                className="absolute left-0 mt-3 w-[300px] bg-white border-2 border-ocean-700 rounded-2xl shadow-xl p-6 flex flex-col space-y-3.5 z-50 normal-case text-left text-[16.94px] text-ocean-700 font-bold transition-all duration-200"
              >
                <div className="absolute top-[-16px] left-0 right-0 h-4 bg-transparent"></div>
                <button onClick={go('/volunteer')} className="text-left hover:underline transition-all">{t('nav.volunteering')}</button>
                <button onClick={go('/programs/gender')} className="text-left hover:underline transition-all">{t('nav.gender')}</button>
                <button onClick={go('/programs/economic')} className="text-left hover:underline transition-all">{t('nav.economic')}</button>
                <button onClick={go('/programs/climate')} className="text-left hover:underline transition-all">{t('nav.climate')}</button>
                <button onClick={go('/programs/strategic')} className="text-left hover:underline transition-all">{t('nav.strategicPlan')}</button>
              </div>
            </div>

            {/* Regions We Serve Dropdown */}
            <div 
              className="relative py-2"
              data-nav-dropdown
              onMouseEnter={() => { handleMouseEnter(regionsDropdownRef); setOpenDropdown('regions'); }}
              onMouseLeave={() => handleMouseLeave(regionsDropdownRef)}
            >
              <button type="button" aria-haspopup="true" aria-expanded={openDropdown === 'regions'} onClick={() => { handleMouseEnter(regionsDropdownRef); setOpenDropdown('regions'); }} className="hover:text-ocean-700 transition-colors flex items-center cursor-pointer">
                {t('nav.regions')} <span className="text-[11px] ml-1.5 text-stone-600">▼</span>
              </button>
              
              <div 
                ref={regionsDropdownRef}
                style={{ display: 'none', opacity: 0, transform: 'translateY(8px)' }}
                className="absolute left-0 mt-3 w-[280px] bg-white border-2 border-ocean-700 rounded-2xl shadow-xl p-6 flex flex-col space-y-4 z-50 normal-case text-left transition-all duration-200"
              >
                <div className="absolute top-[-16px] left-0 right-0 h-4 bg-transparent"></div>
                <div className="flex flex-col space-y-2.5 text-[16.94px] text-ocean-700 font-bold border-b border-ocean-700/25 pb-3">
                  <button onClick={go('/regions/glance')} className="text-left hover:underline transition-all">{t('nav.atAGlance')}</button>
                  <button onClick={go('/regions/where')} className="text-left hover:underline transition-all">{t('nav.whereWeWork')}</button>
                </div>
                
                <div className="text-[16.94px] text-ocean-700 font-bold">
                  <div className="text-[16.94px] font-black text-stone-600 uppercase tracking-widest mb-2">{t('nav.africa')}</div>
                  <div className="flex flex-col space-y-2.5">
                    <button onClick={go('/regions/benin')} className="text-left hover:underline transition-all">{t('nav.benin')}</button>
                    <button onClick={go('/regions/cameroon')} className="text-left hover:underline transition-all">{t('nav.cameroon')}</button>
                    <button onClick={go('/regions/congo')} className="text-left hover:underline transition-all">{t('nav.drCongo')}</button>
                    <button onClick={go('/regions/ethiopia')} className="text-left hover:underline transition-all">{t('nav.ethiopia')}</button>
                    <button onClick={go('/regions/nigeria')} className="text-left hover:underline transition-all">{t('nav.nigeria')}</button>
                    <button onClick={go('/regions/tanzania')} className="text-left hover:underline transition-all">{t('nav.tanzania')}</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Take Action Dropdown */}
            <div 
              className="relative py-2"
              data-nav-dropdown
              onMouseEnter={() => { handleMouseEnter(takeActionDropdownRef); setOpenDropdown('action'); }}
              onMouseLeave={() => handleMouseLeave(takeActionDropdownRef)}
            >
              <button type="button" aria-haspopup="true" aria-expanded={openDropdown === 'action'} onClick={() => { handleMouseEnter(takeActionDropdownRef); setOpenDropdown('action'); }} className="hover:text-ocean-700 transition-colors flex items-center cursor-pointer">
                {t('nav.takeAction')} <span className="text-[11px] ml-1.5 text-stone-600">▼</span>
              </button>
              
              <div 
                ref={takeActionDropdownRef}
                style={{ display: 'none', opacity: 0, transform: 'translateY(8px)' }}
                className="absolute left-0 mt-3 w-[460px] bg-white border-2 border-ocean-700 rounded-2xl shadow-xl p-7 grid grid-cols-2 z-50 normal-case text-left transition-all duration-200"
              >
                <div className="absolute top-[-16px] left-0 right-0 h-4 bg-transparent"></div>
                <div className="border-r border-ocean-700/30 pr-6">
                  <div className="text-[16.94px] font-black text-ocean-700 uppercase tracking-wider mb-4">{t('nav.volunteer')}</div>
                  <div className="flex flex-col space-y-3.5 text-[16.94px] text-ocean-700 font-bold">
                    <button onClick={go('/placements')} className="text-left hover:underline transition-all">{t('nav.placements')}</button>
                    <button onClick={go('/volunteer')} className="text-left hover:underline transition-all">{t('nav.becomeVolunteer')}</button>
                    <button onClick={go('/volunteer-faq')} className="text-left hover:underline transition-all">{t('nav.volunteerFaq')}</button>
                    <button onClick={go('/alumni')} className="text-left hover:underline transition-all">{t('nav.alumni')}</button>
                  </div>
                </div>
                
                <div className="pl-6">
                  <div className="text-[16.94px] font-black text-ocean-700 uppercase tracking-wider mb-4">{t('nav.donate')}</div>
                  <div className="flex flex-col space-y-3.5 text-[16.94px] text-ocean-700 font-bold">
                    <button onClick={go('/donate')} className="text-left hover:underline transition-all">{t('nav.oneTimeGift')}</button>
                    <button onClick={go('/donate/monthly')} className="text-left hover:underline transition-all">{t('nav.donateMonthly')}</button>
                    <button onClick={go('/donate/stocks')} className="text-left hover:underline transition-all">{t('nav.donateStocks')}</button>
                    <button onClick={go('/fundraise')} className="text-left hover:underline transition-all">{t('nav.fundraise')}</button>
                    <button onClick={go('/leave-legacy')} className="text-left hover:underline transition-all">{t('nav.leaveLegacy')}</button>
                    <button onClick={go('/tribute-gifts')} className="text-left hover:underline transition-all">{t('nav.tributeGifts')}</button>
                    <button onClick={go('/partner')} className="text-left hover:underline transition-all">{t('nav.becomePartner')}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pill Action Buttons */}
          <div className="flex items-center space-x-4 text-[14px] font-black tracking-wider uppercase">
            <button
              onClick={go('/volunteer')}
              className="bg-leaf-500 hover:bg-leaf-500 text-ocean-900 px-8 py-3.5 rounded-full flex items-center space-x-2 shadow-sm transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 mr-0.5">
                <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3l.7.8M22 12.5a10 10 0 0 1-18.8 4.2l-.7-.8" />
              </svg>
              <span>{t('nav.volunteer')}</span>
            </button>
            
            <button 
              onClick={go('/donate')}
              className="bg-maize-400 hover:bg-maize-500 text-ocean-900 px-8 py-3.5 rounded-full flex items-center space-x-2 shadow-sm transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Heart className="w-5 h-5 mr-0.5 fill-black stroke-black" />
              <span>{t('nav.donate')}</span>
            </button>
          </div>

        </div>

        {/* Mobile CTA Buttons */}
        <div className="lg:hidden flex items-center space-x-2">
          <button 
            onClick={() => { navigate('/donate'); setIsMobileMenuOpen(false); }}
            className="bg-maize-400 hover:bg-maize-500 text-ocean-900 font-extrabold px-4 py-2 rounded-full text-xs uppercase tracking-wider flex items-center shadow-sm"
          >
            <Heart className="w-3.5 h-3.5 mr-1 fill-black stroke-black" />
            {t('nav.donate')}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-stone-600 p-2" aria-label={isMobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')} aria-expanded={isMobileMenuOpen}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        
      </div>
    </div>

    {/* Mobile Menu Overlay */}
    <div 
      className={`lg:hidden fixed inset-0 top-16 bg-black/50 z-40 transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      onClick={() => setIsMobileMenuOpen(false)}
      aria-hidden="true"
    />

    {/* Mobile Menu Panel — inert when closed so it's not reachable by keyboard/Tab */}
    <div className={`lg:hidden fixed top-16 right-0 h-[calc(100vh-64px)] w-full sm:max-w-sm bg-white z-50 shadow-2xl overflow-y-auto transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`} inert={!isMobileMenuOpen} aria-hidden={!isMobileMenuOpen}>
      <div className="px-6 pt-6 pb-10 space-y-6">
        
        <div>
          <span className="block text-xs font-black text-stone-600 uppercase tracking-widest mb-3">{t('nav.whatWeDo')}</span>
          <div className="flex flex-col space-y-1">
            <button onClick={() => { navigate('/volunteer'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.volunteering')}</span><ChevronRight size={16} className="text-sand-200" /></button>
            <button onClick={() => { navigate('/programs/gender'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.gender')}</span><ChevronRight size={16} className="text-sand-200 shrink-0 ml-2" /></button>
            <button onClick={() => { navigate('/programs/economic'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.economic')}</span><ChevronRight size={16} className="text-sand-200 shrink-0 ml-2" /></button>
            <button onClick={() => { navigate('/programs/climate'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.climate')}</span><ChevronRight size={16} className="text-sand-200 shrink-0 ml-2" /></button>
            <button onClick={() => { navigate('/programs/strategic'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.strategicPlan')}</span><ChevronRight size={16} className="text-sand-200 shrink-0 ml-2" /></button>
          </div>
        </div>

        <div>
          <span className="block text-xs font-black text-stone-600 uppercase tracking-widest mb-3">{t('nav.about')}</span>
          <div className="flex flex-col space-y-1">
            <button onClick={() => { navigate('/about/who'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.who')}</span><ChevronRight size={16} className="text-sand-200" /></button>
            <button onClick={() => { navigate('/about/competencies'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.coreCompetencies')}</span><ChevronRight size={16} className="text-sand-200" /></button>
            <button onClick={() => { navigate('/about/team'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.team')}</span><ChevronRight size={16} className="text-sand-200" /></button>
            <button onClick={() => { navigate('/about/board'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.board')}</span><ChevronRight size={16} className="text-sand-200" /></button>
            <button onClick={() => { navigate('/about/careers'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.careers')}</span><ChevronRight size={16} className="text-sand-200" /></button>
          </div>
        </div>

        <div>
          <span className="block text-xs font-black text-stone-600 uppercase tracking-widest mb-3">{t('nav.regions')}</span>
          <div className="flex flex-col space-y-1">
            <button onClick={() => { navigate('/regions/glance'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.atAGlance')}</span><ChevronRight size={16} className="text-sand-200" /></button>
            <button onClick={() => { navigate('/regions/where'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.whereWeWork')}</span><ChevronRight size={16} className="text-sand-200" /></button>
            <button onClick={() => { navigate('/regions/tanzania'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.moreRegions')}</span><ChevronRight size={16} className="text-sand-200" /></button>
          </div>
        </div>

        <div className="pt-1 border-t border-sand-100">
          <div className="flex flex-col space-y-1 pt-3">
            <button onClick={() => { navigate('/impact-stories'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.impactStories')}</span><ChevronRight size={16} className="text-sand-200" /></button>
            <button onClick={() => { navigate('/news'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.news')}</span><ChevronRight size={16} className="text-sand-200" /></button>
            <button onClick={() => { navigate('/publications'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.publications')}</span><ChevronRight size={16} className="text-sand-200" /></button>
            <button onClick={() => { navigate('/accountability'); setIsMobileMenuOpen(false); }} className="flex items-center justify-between text-left py-2.5 text-base font-semibold text-ocean-900 hover:text-ocean-700 border-b border-sand-100"><span>{t('nav.accountability')}</span><ChevronRight size={16} className="text-sand-200" /></button>
          </div>
        </div>

        <div>
          <span className="block text-xs font-black text-stone-600 uppercase tracking-widest mb-3">{t('nav.takeAction')}</span>
          <div className="space-y-4">
            <div>
              <span className="block text-xs font-black text-success-700 uppercase tracking-wider mb-1.5">{t('nav.volunteer')}</span>
              <div className="flex flex-col space-y-1">
                <button onClick={() => { navigate('/placements'); setIsMobileMenuOpen(false); }} className="text-left py-2.5 text-sm font-semibold text-stone-600 hover:text-ocean-700 border-b border-sand-100">{t('nav.placements')}</button>
                <button onClick={() => { navigate('/volunteer'); setIsMobileMenuOpen(false); }} className="text-left py-2.5 text-sm font-semibold text-stone-600 hover:text-ocean-700 border-b border-sand-100">{t('nav.becomeVolunteer')}</button>
                <button onClick={() => { navigate('/volunteer-faq'); setIsMobileMenuOpen(false); }} className="text-left py-2.5 text-sm font-semibold text-stone-600 hover:text-ocean-700 border-b border-sand-100">{t('nav.volunteerFaq')}</button>
                <button onClick={() => { navigate('/alumni'); setIsMobileMenuOpen(false); }} className="text-left py-2.5 text-sm font-semibold text-stone-600 hover:text-ocean-700 border-b border-sand-100">{t('nav.alumni')}</button>
              </div>
            </div>
            <div>
              <span className="block text-xs font-black text-ember-600 uppercase tracking-wider mb-1.5">{t('nav.donate')}</span>
              <div className="flex flex-col space-y-1">
                <button onClick={() => { navigate('/donate'); setIsMobileMenuOpen(false); }} className="text-left py-2.5 text-sm font-semibold text-stone-600 hover:text-ocean-700 border-b border-sand-100">{t('nav.oneTimeGift')}</button>
                <button onClick={() => { navigate('/donate/monthly'); setIsMobileMenuOpen(false); }} className="text-left py-2.5 text-sm font-semibold text-stone-600 hover:text-ocean-700 border-b border-sand-100">{t('nav.donateMonthly')}</button>
                <button onClick={() => { navigate('/donate/stocks'); setIsMobileMenuOpen(false); }} className="text-left py-2.5 text-sm font-semibold text-stone-600 hover:text-ocean-700 border-b border-sand-100">{t('nav.donateStocks')}</button>
                <button onClick={() => { navigate('/fundraise'); setIsMobileMenuOpen(false); }} className="text-left py-2.5 text-sm font-semibold text-stone-600 hover:text-ocean-700 border-b border-sand-100">{t('nav.fundraise')}</button>
                <button onClick={() => { navigate('/leave-legacy'); setIsMobileMenuOpen(false); }} className="text-left py-2.5 text-sm font-semibold text-stone-600 hover:text-ocean-700 border-b border-sand-100">{t('nav.leaveLegacy')}</button>
                <button onClick={() => { navigate('/tribute-gifts'); setIsMobileMenuOpen(false); }} className="text-left py-2.5 text-sm font-semibold text-stone-600 hover:text-ocean-700 border-b border-sand-100">{t('nav.tributeGifts')}</button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-sand-100 flex flex-col space-y-3">
          <LanguageSwitcher className="justify-center" />
          <button onClick={() => { navigate('/volunteer'); setIsMobileMenuOpen(false); }} className="w-full bg-leaf-500 hover:bg-leaf-500 text-ocean-900 py-3 rounded-full font-extrabold text-sm uppercase tracking-wider">{t('nav.becomeVolunteer')}</button>
          <button onClick={() => { navigate('/donate'); setIsMobileMenuOpen(false); }} className="w-full bg-maize-400 hover:bg-maize-500 text-ocean-900 py-3 rounded-full font-extrabold text-sm uppercase tracking-wider">{t('nav.donate')}</button>
        </div>
      </div>
    </div>
  </nav>
  );
}
