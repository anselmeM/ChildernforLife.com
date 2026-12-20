import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import LanguageDropdown from './LanguageDropdown';
import LanguageSwitcher from './LanguageSwitcher';
import Button from './ui/Button';

// Primary desktop navigation: four grouped menus in a single flat header row.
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

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  const closeMobile = () => setIsMobileMenuOpen(false);

  return (
    <nav
      ref={navRef}
      className="bg-sand-50 sticky top-0 z-50 border-b border-sand-200"
      role="navigation"
      aria-label={t('nav.main')}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 h-16 xl:h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center shrink-0" aria-label="Children for Life — Home">
            <span className="text-2xl sm:text-3xl font-bold text-ocean-900 tracking-tight">Children</span>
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
                    className={`flex items-center gap-1 whitespace-nowrap px-2.5 xl:px-3 py-2 text-sm font-medium transition-colors ${
                      isOpen ? 'text-ember-700' : 'text-ocean-900 hover:text-ember-700'
                    }`}
                  >
                    {t(menu.labelKey)}
                    <ChevronDown size={14} className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>

                  {isOpen && (
                    <div
                      className={`motion-menu absolute top-full mt-1 ${menu.align === 'right' ? 'right-0' : 'left-0'} ${menu.width} bg-white border border-sand-200 rounded-panel p-5 z-50`}
                    >
                      <div className="grid grid-cols-2 gap-x-5 gap-y-1">
                        {menu.columns.map((column, idx) => (
                          <div key={column.headingKey ?? idx} className={menu.columns.length === 1 ? 'col-span-2' : ''}>
                            {column.headingKey && (
                              <div className="px-2.5 pb-1 text-xs font-semibold text-stone-600">
                                {t(column.headingKey)}
                              </div>
                            )}
                            <div className="flex flex-col">
                              {column.links.map((link) => (
                                <Link
                                  key={link.to}
                                  to={link.to}
                                  onClick={() => setOpenDropdown(null)}
                                  className="rounded-control px-2.5 py-2 text-sm font-medium text-ocean-900 hover:bg-sand-50 hover:text-ember-700 transition-colors"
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
            <div className="hidden xl:block">
              <LanguageDropdown />
            </div>

            <div className="hidden xl:flex items-center gap-2">
              <Button to="/volunteer" variant="secondary" size="lg" className="whitespace-nowrap">
                {t('nav.volunteer')}
              </Button>
              <Button to="/donate" variant="primary" size="lg" className="whitespace-nowrap">
                {t('nav.donate')}
              </Button>
            </div>

            {/* Mobile / tablet CTA buttons */}
            <div className="xl:hidden flex items-center gap-2">
              <Button to="/donate" variant="primary" size="sm" className="whitespace-nowrap">
                {t('nav.donate')}
              </Button>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-ocean-900 p-2"
                aria-label={isMobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`xl:hidden fixed inset-0 top-16 bg-ocean-900/50 z-40 transition-opacity duration-200 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={closeMobile}
        aria-hidden="true"
      />

      {/* Mobile Menu Panel — inert when closed so it's not reachable by keyboard/Tab */}
      <div
        className={`xl:hidden fixed top-16 right-0 h-[calc(100vh-64px)] w-full sm:max-w-sm bg-sand-50 z-50 overflow-y-auto border-l border-sand-200 transition-transform duration-200 ease-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        inert={!isMobileMenuOpen}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="px-6 pt-5 pb-10 space-y-4">
          {MOBILE_SECTIONS.map((section) => (
            <details key={section.id} className="group border-b border-sand-200 pb-2">
              <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm font-semibold text-ocean-900 [&::-webkit-details-marker]:hidden">
                <span>{t(section.labelKey)}</span>
                <ChevronDown size={18} className="text-stone-600 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="flex flex-col pb-2">
                {section.links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={closeMobile}
                    className="flex items-center justify-between rounded-control px-1 py-2.5 text-sm font-medium text-stone-600 hover:text-ember-700"
                  >
                    <span>{t(link.labelKey)}</span>
                    <ChevronRight size={15} className="text-stone-400 shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </details>
          ))}

          {/* Take Action group */}
          <details className="group border-b border-sand-200 pb-2">
            <summary className="flex cursor-pointer list-none items-center justify-between py-2 text-sm font-semibold text-ocean-900 [&::-webkit-details-marker]:hidden">
              <span>{t('nav.takeAction')}</span>
              <ChevronDown size={18} className="text-stone-600 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <div className="space-y-4 pb-2 pt-1">
              <div>
                <span className="block text-xs font-semibold text-stone-600 mb-1">{t('nav.volunteer')}</span>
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
                      className="py-2 text-sm font-medium text-stone-600 hover:text-ember-700"
                    >
                      {t(link.labelKey)}
                    </Link>
                  ))}
                </div>
              </div>
              <div>
                <span className="block text-xs font-semibold text-stone-600 mb-1">{t('nav.donate')}</span>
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
                      className="py-2 text-sm font-medium text-stone-600 hover:text-ember-700"
                    >
                      {t(link.labelKey)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </details>

          <div className="pt-3 flex flex-col gap-3">
            <LanguageSwitcher className="justify-center" />
            <Button to="/volunteer" variant="secondary" className="w-full" onClick={closeMobile}>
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
