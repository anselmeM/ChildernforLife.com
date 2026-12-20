import PageSEO from '../../components/PageSEO';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

export default function NotFound() {
  const { t } = useI18n();

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-sand-50 px-4">
      <PageSEO title={t('seo.notFound.title')} description={t('seo.notFound.description')} />
      <div className="motion-page max-w-lg w-full text-center space-y-6">
        <p className="display text-6xl text-ocean-900">404</p>
        <h1 className="font-lora text-2xl font-semibold text-ocean-900">{t('notFound.heading')}</h1>
        <p className="text-stone-600 font-medium leading-relaxed">
          {t('notFound.message')}
        </p>
        <Button to="/" variant="primary">
          {t('common.backToHome')}
        </Button>
      </div>
    </div>
  );
}
