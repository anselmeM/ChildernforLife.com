import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import ProgressBar from '../../components/ProgressBar';
import { campaigns } from '../../data/campaigns';

export default function Campaigns() {
  return (
    <div className="bg-white min-h-screen">
      <PageSEO
        title="Campaigns"
        description="Support a focused campaign — solar power, clean water, and girls' STEM scholarships — and watch the progress."
        path="/campaigns"
      />
      <PageHero
        image={campaigns[0].img}
        eyebrow="Take Action"
        title="Fundraising Campaigns"
        lede="Focused projects with clear goals. Every dollar moves a visible progress bar — and a real community forward."
        overlayClassName="bg-ocean-700/70"
        back={{ to: '/', label: 'Back to Home' }}
      />

      <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {campaigns.map((campaign) => (
            <div key={campaign.slug} className="bg-white border border-sand-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow flex flex-col justify-between">
              <div>
                <Link to={`/campaigns/${campaign.slug}`}>
                  <picture>
                    <source srcSet={campaign.imgCard} type="image/webp" />
                    <img loading="lazy" src={campaign.img} alt={campaign.name} className="w-full h-48 object-cover" />
                  </picture>
                </Link>
                <div className="p-6">
                  <h2 className="text-lg font-black text-ocean-900 mb-1">
                    <Link to={`/campaigns/${campaign.slug}`} className="hover:text-ocean-700 transition-colors">{campaign.name}</Link>
                  </h2>
                  <p className="text-stone-600 font-semibold text-xs leading-relaxed mb-5">{campaign.tagline}</p>
                  <ProgressBar raised={campaign.raised} goal={campaign.goal} />
                </div>
              </div>
              <div className="p-6 pt-0 flex gap-3">
                <Link
                  to={`/donate?campaign=${campaign.slug}`}
                  className="flex-1 bg-ember-600 text-white font-extrabold text-xs uppercase tracking-wider px-4 py-3 rounded-xl text-center hover:bg-ember-700 transition-colors"
                >
                  Donate
                </Link>
                <Link
                  to={`/campaigns/${campaign.slug}`}
                  className="flex items-center justify-center gap-1 border border-ocean-700 text-ocean-700 font-extrabold text-xs uppercase tracking-wider px-4 py-3 rounded-xl hover:bg-ocean-700 hover:text-white transition-colors"
                >
                  Details <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
