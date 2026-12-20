import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useI18n } from '../i18n/useI18n';
import { LANGUAGES } from '../i18n/translations';

export default function LanguageDropdown() {
  const { language, setLanguage } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const current = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  // Close when clicking outside.
  useEffect(() => {
    const onPointerDown = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label="Language"
        className="flex items-center gap-1 whitespace-nowrap text-sm font-medium text-ocean-900 hover:text-ember-700 transition-colors"
      >
        {current.label}
        <ChevronDown size={14} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      <div
        role="menu"
        className={`motion-menu absolute right-0 mt-2 w-[150px] bg-white border border-sand-200 rounded-panel p-1.5 flex-col z-50 text-left ${open ? 'flex' : 'hidden'}`}
      >
        {LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            type="button"
            role="menuitem"
            onClick={() => {
              setLanguage(lang.code);
              setOpen(false);
            }}
            className={`w-full text-left px-3 py-2 rounded-control text-sm transition-colors ${
              lang.code === language
                ? 'bg-sand-50 font-semibold text-ocean-900'
                : 'text-stone-600 hover:bg-sand-50 hover:text-ocean-900'
            }`}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
}
