import { useI18n } from '../i18n/useI18n';

export default function ProgressBar({ raised, goal, className = '' }) {
  const { t, language } = useI18n();
  const locale = language === 'fr' ? 'fr-FR' : language === 'sw' ? 'sw-KE' : 'en-US';
  const percent = goal > 0 ? Math.min(100, Math.round((raised / goal) * 100)) : 0;
  const fill = (key, amount) =>
    t(key)
      .replace('{amount}', amount.toLocaleString(locale))
      .replace('{percent}', String(percent));

  return (
    <div className={className}>
      <div className="flex justify-between items-baseline text-[11px] font-black mb-1.5">
        <span className="text-ocean-700 uppercase tracking-wider">{fill('progress.raisedLabel', raised)}</span>
        <span className="text-stone-400">{fill('progress.goalLabel', goal)}</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label={t('progress.ariaLabel')}
        className="h-3 bg-sand-100 rounded-full overflow-hidden"
      >
        <div className="h-full bg-ember-600 rounded-full transition-all" style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
