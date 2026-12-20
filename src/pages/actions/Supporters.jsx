import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';
import groupCelebration from '../../assets/group_celebration.jpg';

export default function Supporters() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO
        title={t('seo.supporters.title')}
        description={t('seo.supporters.description')}
        path="/supporters"
      />
      <PageHero
        image={groupCelebration}
        eyebrow={t('supporters.eyebrow')}
        title={t('supporters.title')}
        lede={t('supporters.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="display text-2xl sm:text-3xl text-ocean-900 mb-4">{t('supporters.thankYou')}</h2>
        <p className="text-body text-stone-600 font-medium leading-relaxed mb-4">{t('supporters.lede')}</p>
        <p className="text-sm text-stone-600 leading-relaxed mb-8">{t('supporters.privacyNote')}</p>
        <Button to="/donate" variant="primary">{t('nav.donate')}</Button>
      </section>
    </div>
  );
}
