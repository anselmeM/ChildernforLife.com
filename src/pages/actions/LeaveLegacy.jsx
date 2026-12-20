import familyHug from '../../assets/family_hug.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

export default function LeaveLegacy() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.legacy.title')} description={t('seo.legacy.description')} path="/leave-legacy" />
      <PageHero
        image={familyHug}
        eyebrow={t('legacy.eyebrow')}
        title={t('legacy.title')}
        lede={t('legacy.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-8">
          <p className="text-lede text-stone-600 font-medium leading-relaxed">{t('legacy.intro')}</p>
          <div className="border border-sand-200 bg-sand-50 p-6 sm:p-8 rounded-panel">
            <h2 className="display text-2xl text-ocean-900 mb-4">{t('legacy.whyTitle')}</h2>
            <p className="text-stone-600 font-medium text-body leading-relaxed mb-4">{t('legacy.whyP1')}</p>
            <p className="text-stone-600 font-medium text-body leading-relaxed">{t('legacy.whyP2')}</p>
            <div className="pt-6">
              <Button to="/contact" variant="primary">{t('legacy.contactTeam')}</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
