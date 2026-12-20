import childrenGifts from '../../assets/children_gifts.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

export default function Fundraise() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.fundraise.title')} description={t('seo.fundraise.description')} path="/fundraise" />
      <PageHero
        image={childrenGifts}
        eyebrow={t('fundraise.eyebrow')}
        title={t('fundraise.title')}
        lede={t('fundraise.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-lede text-stone-600 font-medium leading-relaxed text-center max-w-2xl mx-auto">
            {t('fundraise.intro')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: t('fundraise.card1Title'), desc: t('fundraise.card1Desc') },
              { title: t('fundraise.card2Title'), desc: t('fundraise.card2Desc') },
              { title: t('fundraise.card3Title'), desc: t('fundraise.card3Desc') },
            ].map((f, i) => (
              <div key={i} className="border border-sand-200 bg-sand-50 rounded-panel p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <h2 className="font-lora text-lg font-semibold text-ocean-900 mb-3">{f.title}</h2>
                  <p className="text-stone-600 font-medium text-body-sm leading-relaxed mb-6">{f.desc}</p>
                </div>
                <Button to="/contact" variant="quiet" className="self-start">
                  {t('fundraise.start')}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
