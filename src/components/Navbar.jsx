import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Heart, ChevronDown, ChevronRight } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import LanguageDropdown from './LanguageDropdown';
import LanguageSwitcher from './LanguageSwitcher';
import Button from './ui/Button';

// Primary desktop navigation: four grouped menus instead of a two-row header.
// Each menu opens on hover or click, closes on Escape/outside click or after
// navigating, and keeps every link as a real <Link> for keyboard/middle-click.
const MENU_CONFIG = [
  {
    id: 'what',
    labelKey: 'nav.whatWeDo',
    width: 'w-[300px]',
    columns: [
      {
        links: [
          { to: '/volunteer', labelKey: 'nav.volunteering' },
          { to: '/programs/gender', labelKey: 'nav.gender' },
          { to: '/programs/economic', labelKey: 'nav.economic' },
          { to: '/programs/climate', labelKey: 'nav.climate' },
          { to: '/programs/strategic', labelKey: 'nav.strategicPlan' },
        ],
      },
    ],
  },
  {
    id: 'regions',
    labelKey: 'nav.regions',
    width: 'w-[280px]',
    columns: [
      {
        links: [
          { to: '/regions/glance', labelKey: 'nav.atAGlance' },
          { to: '/regions/where', labelKey: 'nav.whereWeWork' },
        ],
      },
      {
        headingKey: 'nav.africa',
        links: [
          { to: '/regions/benin', labelKey: 'nav.benin' },
          { to: '/regions/cameroon', labelKey: 'nav.cameroon' },
          { to: '/regions/congo', labelKey: 'nav.drCongo' },
          { to: '/regions/ethiopia', labelKey: 'nav.ethiopia' },
          { to: '/regions/nigeria', labelKey: 'nav.nigeria' },
          { to: '/regions/tanzania', labelKey: 'nav.tanzania' },
        ],
      },
    ],
  },
  {
    id: 'action',
    labelKey: 'nav.takeAction',
    width: 'w-[460px]',
    columns: [
      {
        headingKey: 'nav.volunteer',
        links: [
          { to: '/placements', labelKey: 'nav.placements' },
          { to: '/volunteer', labelKey: 'nav.becomeVolunteer' },
          { to: '/volunteer-faq', labelKey: 'nav.volunteerFaq' },
          { to: '/alumni', labelKey: 'nav.alumni' },
        ],
      },
      {
        headingKey: 'nav.donate',
        links: [
          { to: '/donate', labelKey: 'nav.oneTimeGift' },
          { to: '/donate/monthly', labelKey: 'nav.donateMonthly' },
          { to: '/donate/stocks', labelKey: 'nav.donateStocks' },
          { to: '/fundraise', labelKey: 'nav.fundraise' },
          { to: '/leave-legacy', labelKey: 'nav.leaveLegacy' },
          { to: '/tribute-gifts', labelKey: 'nav.tributeGifts' },
          { to: '/partner', labelKey: 'nav.becomePartner' },
        ],
      },
    ],
  },
  {
    id: 'about',
    labelKey: 'nav.about',
    width: 'w-[480px]',
    align: 'right',
    columns: [
      {
        headingKey: 'nav.about',
        links: [
          { to: '/about/who', labelKey: 'nav.who' },
          { to: '/about/competencies', labelKey: 'nav.coreCompetencies' },
          { to: '/about/team', labelKey: 'nav.team' },
          { to: '/about/board', labelKey: 'nav.board' },
          { to: '/about/careers', labelKey: 'nav.careers' },
        ],
      },
      {
        headingKey: 'footer.stayInformed',
        links: [
          { to: '/impact-stories', labelKey: 'nav.impactStories' },
          { to: '/news', labelKey: 'nav.news' },
          { to: '/publications', labelKey: 'nav.publications' },
          { to: '/accountability', labelKey: 'nav.accountability' },
        ],
      },
    ],
  },
];

const MOBILE_SECTIONS = [
  {
    id: 'mobile-what',
    labelKey: 'nav.whatWeDo',
    links: [
      { to: '/volunteer', labelKey: 'nav.volunteering' },
      { to: '/programs/gender', labelKey: 'nav.gender' },
      { to: '/programs/economic', labelKey: 'nav.economic' },
      { to: '/programs/climate', labelKey: 'nav.climate' },
      { to: '/programs/strategic', labelKey: 'nav.strategicPlan' },
    ],
  },
  {
    id: 'mobile-about',
    labelKey: 'nav.about',
    links: [
      { to: '/about/who', labelKey: 'nav.who' },
      { to: '/about/competencies', labelKey: 'nav.coreCompetencies' },
      { to: '/about/team', labelKey: 'nav.team' },
      { to: '/about/board', labelKey: 'nav.board' },
      { to: '/about/careers', labelKey: 'nav.careers' },
    ],
  },
  {
    id: 'mobile-regions',
    labelKey: 'nav.regions',
    links: [
      { to: '/regions/glance', labelKey: 'nav.atAGlance' },
      { to: '/regions/where', labelKey: 'nav.whereWeWork' },
      { to: '/regions/tanzania', labelKey: 'nav.moreRegions' },
    ],
  },
  {
    id: 'mobile-stories',
    labelKey: 'footer.stayInformed',
    links: [
      { to: '/impact-stories', labelKey: 'nav.impactStories' },
      { to: '/news', labelKey: 'nav.news' },
      { to: '/publications', labelKey: 'nav.publications' },
      { to: '/accountability', labelKey: 'nav.accountability' },
    ],
  },
];

export default function Navbar() {
  const { t } = useI18n();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navRef = useRef(null);
  const closeTimer = useRef(null);

  const openMenu = (id) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpenDropdown(id);
  };

  const scheduleMenuClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenDropdown(null), 140);
  };

  // Keyboard + outside-click dismissal for desktop menus and mobile drawer.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setIsMobileMenuOpen(false);
      }
    };
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      if (closeTimer.current) clearTimeout(closeTimer.current);
    };
  }, []);

  // Lock page scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const closeMobile = () => setIsMobileMenuOpen(false);

  const desktopVolunteerIcon = (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5" aria-hidden="true">
      <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3l.7.8M22 12.5a10 10 0 0 1-18.8 4.2l-.7-.8" />
    </svg>
  );

  return (
    <nav
      ref={navRef}
      className="bg-white sticky top-0 z-50 border-b border-sand-200 shadow-sm"
      role="navigation"
      aria-label={t('nav.main')}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 h-16 xl:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0" aria-label="Children for Life — Home">
            <span className="text-2xl sm:text-3xl font-bold text-ocean-700 tracking-tight">Children</span>
            <span className="text-base sm:text-lg xl:text-xl font-light text-stone-600 ml-1 sm:ml-2">for Life</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center justify-center gap-1 flex-1">
            {MENU_CONFIG.map((menu) => {
              const isOpen = openDropdown === menu.id;
              return (
                <div
                  key={menu.id}
                  className="relative"
                  onMouseEnter={() => openMenu(menu.id)}
                  onMouseLeave={scheduleMenuClose}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    onClick={() => openMenu(menu.id)}
                    className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 xl:px-3 py-2 text-xs font-semibold uppercase tracking-wide transition-colors ${
                      isOpen ? 'bg-sand-100 text-ocean-700' : 'text-ocean-900 hover:bg-sand-100 hover:text-ocean-700'
                    }`}
                  >
                    {t(menu.labelKey)}
                    <ChevronDown size={14} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>

                  {isOpen && (
                    <div
                      className={`absolute top-full mt-1 ${menu.align === 'right' ? 'right-0' : 'left-0'} ${menu.width} bg-white border border-sand-200 rounded-card shadow-lift p-5 z-50`}
                    >
                      <div className="grid grid-cols-2 gap-x-5 gap-y-1">
                        {menu.columns.map((column, idx) => (
                          <div key={column.headingKey ?? idx} className={menu.columns.length === 1 ? 'col-span-2' : ''}>
                            {column.headingKey && (
                              <div className="px-3 pb-1 text-eyebrow font-semibold uppercase text-stone-600">
                                {t(column.headingKey)}
                              </div>
                            )}
                            <div className="flex flex-col">
                              {column.links.map((link) => (
                                <Link
                                  key={link.to}
                                  to={link.to}
                                  onClick={() => setOpenDropdown(null)}
                                  className="rounded-lg px-3 py-2 text-sm font-medium text-ocean-900 hover:bg-sand-50 hover:text-ocean-700 transition-colors"
                                >
                                  {t(link.labelKey)}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden xl:block text-sm font-semibold text-ocean-700">
              <LanguageDropdown />
            </div>

            <div className="hidden xl:flex items-center gap-2">
              <Button
                to="/volunteer"
                variant="volunteer"
                aria-label={t('nav.volunteer')}
                title={t('nav.volunteer')}
              >
                {desktopVolunteerIcon}
              </Button>
              <Button to="/donate" variant="primary" size="lg" className="whitespace-nowrap">
                <Heart className="w-5 h-5" aria-hidden="true" />
                {t('nav.donate')}
              </Button>
            </div>

            {/* Mobile / tablet CTA buttons */}
            <div className="xl:hidden flex items-center gap-2">
              <Button to="/donate" variant="primary" className="px-4 py-2 whitespace-nowrap">
                <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                {t('nav.donate')}
              </Button>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-stone-600 p-2"
                aria-label={isMobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`xl:hidden fixed inset-0 top-16 bg-black/50 z-40 transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      {/* Mobile Menu Panel — inert when closed so it's not reachable by keyboard/Tab */}
      <div
        className={`xl:hidden fixed top-16 right-0 h-[calc(100vh-64px)] w-full sm:max-w-sm bg-white z-50 shadow-2xl overflow-y-auto transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        inert={!isMobileMenuOpen}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="px-6 pt-5 pb-10 space-y-4">
          {MOBILE_SECTIONS.map((section) => (
            <details key={section.id} className="group border-b border-sand-200 pb-2">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm font-bold uppercase tracking-wide text-ocean-900 [&::-webkit-details-marker]:hidden">
                <span>{t(section.labelKey)}</span>
                <ChevronDown size={18} className="text-stone-600 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="flex flex-col pb-2">
                {section.links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={closeMobile}
                    className="flex items-center justify-between py-2.5 text-base font-medium text-stone-600 hover:text-ocean-700"
                  >
                    <span>{t(link.labelKey)}</span>
                    <ChevronRight size={16} className="text-sand-200 shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </details>
          ))}

          {/* Take Action group */}
          <details className="group border-b border-sand-200 pb-2">
            <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm font-bold uppercase tracking-wide text-ocean-900 [&::-webkit-details-marker]:hidden">
              <span>{t('nav.takeAction')}</span>
              <ChevronDown size={18} className="text-stone-600 transition-transform group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="space-y-4 pb-2 pt-1">
              <div>
                <span className="block text-eyebrow font-semibold text-success-700 uppercase mb-1">{t('nav.volunteer')}</span>
                <div className="flex flex-col">
                  {[
                    { to: '/placements', labelKey: 'nav.placements' },
                    { to: '/volunteer', labelKey: 'nav.becomeVolunteer' },
                    { to: '/volunteer-faq', labelKey: 'nav.volunteerFaq' },
                    { to: '/alumni', labelKey: 'nav.alumni' },
                  ].map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={closeMobile}
                      className="py-2 text-sm font-medium text-stone-600 hover:text-ocean-700"
                    >
                      {t(link.labelKey)}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <span className="block text-eyebrow font-semibold text-ember-600 uppercase mb-1">{t('nav.donate')}</span>
                <div className="flex flex-col">
                  {[
                    { to: '/donate', labelKey: 'nav.oneTimeGift' },
                    { to: '/donate/monthly', labelKey: 'nav.donateMonthly' },
                    { to: '/donate/stocks', labelKey: 'nav.donateStocks' },
                    { to: '/fundraise', labelKey: 'nav.fundraise' },
                    { to: '/leave-legacy', labelKey: 'nav.leaveLegacy' },
                    { to: '/tribute-gifts', labelKey: 'nav.tributeGifts' },
                    { to: '/partner', labelKey: 'nav.becomePartner' },
                  ].map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={closeMobile}
                      className="py-2 text-sm font-medium text-stone-600 hover:text-ocean-700"
                    >
                      {t(link.labelKey)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </details>

          <div className="pt-3 flex flex-col space-y-3">
            <LanguageSwitcher className="justify-center" />
            <Button to="/volunteer" variant="volunteer" className="w-full" onClick={closeMobile}>
              {t('nav.becomeVolunteer')}
            </Button>
            <Button to="/donate" variant="primary" className="w-full" onClick={closeMobile}>
              {t('nav.donate')}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
