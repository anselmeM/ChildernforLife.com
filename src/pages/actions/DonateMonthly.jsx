import { useNavigate } from 'react-router-dom';
import childGift from '../../assets/child_gift.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

export default function DonateMonthly() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.monthly.title')} description={t('seo.monthly.description')} path="/donate/monthly" />
      <PageHero
        image={childGift}
        eyebrow={t('monthly.eyebrow')}
        title={t('monthly.title')}
        lede={t('monthly.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <p className="text-lede text-stone-600 font-medium leading-relaxed">{t('monthly.intro')}</p>
          <div className="text-left space-y-4">
            <h2 className="font-lora text-xl font-semibold text-ocean-900 text-center">
              {t('monthly.sponsorshipHeading')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { amt: 20, designation: 'child-sponsorship', title: t('monthly.childTitle'), text: t('monthly.childDesc') },
                { amt: 600, designation: 'class-sponsorship', title: t('monthly.classTitle'), text: t('monthly.classDesc') },
              ].map((s) => (
                <button
                  key={s.amt}
                  type="button"
                  onClick={() => navigate('/donate', { state: { amountUsd: s.amt, frequency: 'monthly', designation: s.designation } })}
                  className="text-left border border-sand-200 rounded-panel p-6 bg-sand-50 flex flex-col justify-between gap-4 hover:border-ocean-900 transition-colors"
                >
                  <div>
                    <div className="font-lora text-2xl font-semibold text-ocean-900 mb-1">
                      ${s.amt}
                      <span className="text-meta font-medium text-stone-600">{t('monthly.perMonth')}</span>
                    </div>
                    <div className="font-semibold text-sm text-ocean-900 mb-1">{s.title}</div>
                  </div>
                  <div className="text-stone-600 font-medium text-body-sm leading-relaxed">{s.text}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { amt: 15, text: t('monthly.books') },
              { amt: 35, text: t('monthly.solar') },
              { amt: 75, text: t('monthly.water') },
            ].map((m, i) => (
              <button
                key={i}
                type="button"
                onClick={() => navigate('/donate', { state: { amountUsd: m.amt, frequency: 'monthly' } })}
                className="text-left border border-sand-200 rounded-panel p-6 bg-white flex flex-col justify-between gap-3 hover:border-ocean-900 transition-colors"
              >
                <div className="font-lora text-2xl font-semibold text-ocean-900">${m.amt}</div>
                <div className="text-stone-600 font-medium text-body-sm leading-relaxed">{m.text}</div>
              </button>
            ))}
          </div>
          <div className="pt-6">
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={() => navigate('/donate', { state: { frequency: 'monthly' } })}
            >
              {t('monthly.start')}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
