import { useNavigate, useParams, Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import ProgressBar from '../../components/ProgressBar';
import { campaignBySlug } from '../../data/campaigns';

export default function CampaignDetail() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const campaign = campaignBySlug(slug);

  if (!campaign) {
    return (
      <div className="min-h-[70vh] bg-white flex items-center justify-center px-4">
        <PageSEO title="Campaign Not Found" description="This campaign could not be found." path={`/campaigns/${slug || ''}`} />
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-black text-ocean-900 mb-4">Campaign Not Found</h1>
          <p className="text-stone-600 font-semibold text-sm mb-8">This campaign may have ended or been removed.</p>
          <button onClick={() => navigate('/campaigns')} className="bg-ocean-700 text-white px-8 py-3 rounded-full font-bold hover:bg-ocean-800 text-xs uppercase tracking-widest">
            Back to Campaigns
          </button>
        </div>
      </div>
    );
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://childrenforlife.com/' },
      { '@type': 'ListItem', position: 2, name: 'Campaigns', item: 'https://childrenforlife.com/campaigns' },
      { '@type': 'ListItem', position: 3, name: campaign.name, item: `https://childrenforlife.com/campaigns/${campaign.slug}` },
    ],
  };

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={campaign.name} description={campaign.tagline} path={`/campaigns/${campaign.slug}`} image={campaign.img} schema={breadcrumbSchema} />
      <PageHero
        image={campaign.img}
        align="bottom"
        width="narrow"
        overlayClassName="bg-ocean-700/70"
        back={{ to: '/campaigns', label: 'All Campaigns' }}
        title={campaign.name}
        lede={campaign.tagline}
      />

      <div className="py-12 sm:py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sand-50 border border-ocean-700/15 rounded-3xl p-6 md:p-8 mb-10">
          <ProgressBar raised={campaign.raised} goal={campaign.goal} />
          <Link
            to={`/donate?campaign=${campaign.slug}`}
            className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-ember-600 text-white font-extrabold text-sm px-8 py-4 rounded-xl hover:bg-ember-700 transition-colors shadow-sm uppercase tracking-wider"
          >
            <Heart className="w-4 h-4 fill-white" /> Donate to this campaign
          </Link>
          <p className="mt-3 text-[11px] text-stone-600 font-semibold">
            Your gift is tagged with this campaign and appears in the total above.
          </p>
        </div>

        {campaign.body.map((paragraph, i) => (
          <p key={i} className="text-stone-600 leading-relaxed text-base mb-6">{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
