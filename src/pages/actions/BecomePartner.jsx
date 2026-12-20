import { useNavigate } from 'react-router-dom';
import communityGifts from '../../assets/community_gifts.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

export default function BecomePartner() {
  const navigate = useNavigate();
  const { t } = useI18n();

  const inputClass =
    'w-full border border-sand-200 rounded-control px-3.5 py-2.5 text-sm font-medium bg-white focus:outline-none focus:border-ocean-900';

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.partner.title')} description={t('seo.partner.description')} path="/partner" />
      <PageHero
        image={communityGifts}
        eyebrow={t('partner.eyebrow')}
        title={t('partner.title')}
        lede={t('partner.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-lede text-stone-600 font-medium leading-relaxed text-center max-w-2xl mx-auto">
            {t('partner.intro')}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
            <div className="space-y-6">
              <h2 className="display text-2xl text-ocean-900">{t('partner.whyHeading')}</h2>
              <ul className="space-y-4 text-body text-stone-600 font-medium leading-relaxed">
                <li className="border-l-2 border-sand-200 pl-4">{t('partner.bullet1')}</li>
                <li className="border-l-2 border-sand-200 pl-4">{t('partner.bullet2')}</li>
                <li className="border-l-2 border-sand-200 pl-4">{t('partner.bullet3')}</li>
              </ul>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); alert(t('partner.successAlert')); navigate('/'); }}
              className="space-y-4 bg-sand-50 border border-sand-200 p-6 sm:p-8 rounded-panel"
            >
              <div>
                <label htmlFor="partner-company" className="block text-eyebrow font-semibold text-stone-600 mb-1.5">
                  {t('partner.companyLabel')}
                </label>
                <input id="partner-company" required type="text" className={inputClass} />
              </div>
              <div>
                <label htmlFor="partner-contact" className="block text-eyebrow font-semibold text-stone-600 mb-1.5">
                  {t('partner.contactNameLabel')}
                </label>
                <input id="partner-contact" required type="text" className={inputClass} />
              </div>
              <div>
                <label htmlFor="partner-email" className="block text-eyebrow font-semibold text-stone-600 mb-1.5">
                  {t('partner.contactEmailLabel')}
                </label>
                <input id="partner-email" required type="email" className={inputClass} />
              </div>
              <Button type="submit" variant="primary" size="lg" className="w-full">
                {t('partner.submitButton')}
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
