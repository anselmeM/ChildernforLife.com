import { useI18n } from '../i18n/useI18n';
import { LANGUAGES } from '../i18n/translations';

export default function LanguageSwitcher({ className = '', onDark = false }) {
  const { language, setLanguage } = useI18n();

  return (
    <div className={`flex items-center gap-3 ${className}`} role="group" aria-label="Language">
      {LANGUAGES.map((lang) => {
        const active = lang.code === language;
        const tone = onDark
          ? active
            ? 'text-white font-semibold underline decoration-1 underline-offset-4'
            : 'text-sand-100 hover:text-white'
          : active
            ? 'text-ocean-900 font-semibold underline decoration-1 underline-offset-4'
            : 'text-stone-600 hover:text-ocean-900';
        return (
          <button
            key={lang.code}
            type="button"
            onClick={() => setLanguage(lang.code)}
            aria-pressed={active}
            className={`text-xs transition-colors ${tone}`}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
}
