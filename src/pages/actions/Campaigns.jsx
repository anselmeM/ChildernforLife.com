import { Link } from 'react-router-dom';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { campaigns } from '../../data/campaigns';
import { useI18n } from '../../i18n/useI18n';

export default function Campaigns() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO
        title={t('seo.campaigns.title')}
        description={t('seo.campaigns.description')}
        path="/campaigns"
      />
      <PageHero
        image={campaigns[0].img}
        eyebrow={t('nav.takeAction')}
        title={t('campaigns.title')}
        lede={t('campaigns.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {campaigns.map((campaign) => (
            <article key={campaign.slug} className="bg-white border border-sand-200 rounded-panel overflow-hidden flex flex-col justify-between">
              <div>
                <Link to={`/campaigns/${campaign.slug}`} className="block">
                  <img
                    loading="lazy"
                    src={campaign.imgCard || campaign.img}
                    alt={t(campaign.nameKey)}
                    className="w-full aspect-[4/3] object-cover"
                  />
                </Link>
                <div className="p-6">
                  <h2 className="font-lora text-xl font-semibold text-ocean-900 mb-2">
                    <Link to={`/campaigns/${campaign.slug}`} className="hover:text-ember-700 transition-colors">
                      {t(campaign.nameKey)}
                    </Link>
                  </h2>
                  <p className="text-sm text-stone-600 leading-relaxed">
                    {t(campaign.taglineKey)}
                  </p>
                </div>
              </div>
              <div className="p-6 pt-0 flex gap-3">
                <Button to={`/donate?campaign=${campaign.slug}`} variant="primary" size="sm" className="flex-1">
                  {t('nav.donate')}
                </Button>
                <Button to={`/campaigns/${campaign.slug}`} variant="secondary" size="sm" className="flex-1 justify-center">
                  {t('campaigns.detailsButton')}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
