import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';
import volunteerTeam from '../../assets/volunteer_team.jpg';

export default function Alumni() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.alumni.title')} description={t('seo.alumni.description')} path="/alumni" />
      <PageHero
        image={volunteerTeam}
        eyebrow={t('nav.takeAction')}
        title={t('alumni.title')}
        lede={t('alumni.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-body text-stone-600 font-medium leading-relaxed mb-6">{t('alumni.intro')}</p>
        <p className="text-body-sm text-stone-600 leading-relaxed mb-8">{t('alumni.note')}</p>
        <Button to="/contact" variant="primary">{t('footer.contactUs')}</Button>
      </section>
    </div>
  );
}
