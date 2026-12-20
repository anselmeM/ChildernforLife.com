import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';
import communityCare from '../../assets/community_care.jpg';

export default function Board() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.board.title')} description={t('seo.board.description')} path="/about/board" />
      <PageHero
        image={communityCare}
        eyebrow={t('nav.about')}
        title={t('board.title')}
        lede={t('board.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <p className="text-body text-stone-600 font-medium leading-relaxed">{t('board.intro')}</p>
        <div className="border-t border-sand-200 pt-8">
          <h2 className="display text-2xl text-ocean-900 mb-3">{t('team.structure2Role')}</h2>
          <p className="text-body text-stone-600 font-medium leading-relaxed">{t('team.structure2Desc')}</p>
        </div>
      </section>
    </div>
  );
}
