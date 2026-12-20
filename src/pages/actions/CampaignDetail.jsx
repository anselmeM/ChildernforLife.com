import { useParams } from 'react-router-dom';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { campaignBySlug } from '../../data/campaigns';
import { useI18n } from '../../i18n/useI18n';

export default function CampaignDetail() {
  const { t } = useI18n();
  const { slug } = useParams();
  const campaign = campaignBySlug(slug);

  if (!campaign) {
    return (
      <div className="min-h-[70vh] bg-white flex items-center justify-center px-4">
        <PageSEO title={t('campaignDetail.notFoundTitle')} description={t('campaignDetail.notFoundDescription')} path={`/campaigns/${slug || ''}`} />
        <div className="text-center max-w-md">
          <h1 className="display text-2xl text-ocean-900 mb-4">{t('campaignDetail.notFoundTitle')}</h1>
          <p className="text-stone-600 font-medium text-sm mb-8">{t('campaignDetail.notFoundMessage')}</p>
          <Button to="/campaigns" variant="primary">{t('campaignDetail.backToCampaigns')}</Button>
        </div>
      </div>
    );
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://childrenforlife.com/' },
      { '@type': 'ListItem', position: 2, name: t('seo.campaigns.title'), item: 'https://childrenforlife.com/campaigns' },
      { '@type': 'ListItem', position: 3, name: t(campaign.nameKey), item: `https://childrenforlife.com/campaigns/${campaign.slug}` },
    ],
  };

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t(campaign.nameKey)} description={t(campaign.taglineKey)} path={`/campaigns/${campaign.slug}`} image={campaign.img} schema={breadcrumbSchema} />
      <PageHero
        image={campaign.img}
        align="bottom"
        width="narrow"
        back={{ to: '/campaigns', label: t('campaignDetail.allCampaigns') }}
        title={t(campaign.nameKey)}
        lede={t(campaign.taglineKey)}
      />

      <div className="py-12 sm:py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-body text-stone-600 font-medium leading-relaxed mb-8">
          {t('campaigns.infoPending')}
        </p>
        <Button to={`/donate?campaign=${campaign.slug}`} variant="primary" size="lg">
          {t('campaignDetail.donateButton')}
        </Button>
        <p className="mt-3 text-sm text-stone-600">
          {t('campaignDetail.donateNote')}
        </p>
      </div>
    </div>
  );
}
