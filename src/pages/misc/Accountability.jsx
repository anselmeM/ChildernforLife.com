import giftBags from '../../assets/gift_bags.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

export default function Accountability() {
  const { t } = useI18n();

  const funds = [
    { pct: '75%', label: t('accountability.fund1Label') },
    { pct: '10%', label: t('accountability.fund2Label') },
    { pct: '15%', label: t('accountability.fund3Label') },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.accountability.title')} description={t('seo.accountability.description')} path="/accountability" />
      <PageHero
        image={giftBags}
        eyebrow={t('accountability.eyebrow')}
        title={t('accountability.title')}
        lede={t('accountability.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <p className="text-lede text-stone-600 font-medium leading-relaxed">{t('accountability.intro')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {funds.map((item) => (
            <div key={item.pct} className="bg-sand-50 border border-sand-200 rounded-panel p-6 text-center">
              <p className="font-lora text-3xl font-semibold text-ember-700">{item.pct}</p>
              <p className="text-stone-600 font-medium text-body-sm leading-relaxed mt-2">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="bg-sand-50 border border-sand-200 p-6 sm:p-8 rounded-panel space-y-4">
          <h2 className="display text-2xl text-ocean-900">{t('accountability.auditTitle')}</h2>
          <p className="text-stone-600 font-medium text-body leading-relaxed">{t('accountability.auditText')}</p>
        </div>
        <div className="bg-white border border-sand-200 p-6 sm:p-8 rounded-panel space-y-4">
          <h2 className="display text-2xl text-ocean-900">{t('accountability.financialTitle')}</h2>
          <p className="text-stone-600 font-medium text-body leading-relaxed">{t('accountability.financialText')}</p>
          <div className="pt-2">
            <Button to="/contact" variant="primary">{t('footer.contactUs')}</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
