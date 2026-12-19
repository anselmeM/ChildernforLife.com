import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import CountUp from '../../components/CountUp';
import { impactStats } from '../../data/impactStats';
import { donorMilestones } from '../../data/donorWall';
import { campaignBySlug } from '../../data/campaigns';
import { useI18n } from '../../i18n/useI18n';
import groupCelebration from '../../assets/group_celebration.jpg';

const totalRaised = donorMilestones.reduce((sum, m) => sum + m.amount, 0);

export default function Supporters() {
  const { t, language } = useI18n();
  const locale = language === 'fr' ? 'fr-FR' : language === 'sw' ? 'sw-KE' : 'en-US';

  return (
    <div className="bg-white min-h-screen">
      <PageSEO
        title={t('seo.supporters.title')}
        description={t('seo.supporters.description')}
        path="/supporters"
      />
      <PageHero
        image={groupCelebration}
        eyebrow={t('supporters.eyebrow')}
        title={t('supporters.title')}
        lede={t('supporters.lede')}
        overlayClassName="bg-ocean-700/70"
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <section className="py-12 sm:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sand-50 border border-ocean-700/15 rounded-3xl p-8 md:p-12 text-center mb-14">
          <div className="inline-flex items-center gap-2 text-ember-600 text-[11px] font-black tracking-widest uppercase bg-sun-500/15 px-3 py-1.5 rounded-full mb-4">
            <Heart className="w-3.5 h-3.5 fill-sun-500" /> {t('supporters.thankYou')}
          </div>
          <div className="text-5xl sm:text-6xl font-black text-ocean-700 mb-3">
            <CountUp value={totalRaised} suffix="" /> USD
          </div>
          <p className="text-stone-600 font-semibold text-sm">{t('supporters.milestonesCaption')}</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-sand-200 mb-16">
          {impactStats.map((stat) => (
            <div key={stat.labelKey} className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ember-600 mb-2">
                <CountUp value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
              </div>
              <div className="text-[11px] text-stone-600 font-bold uppercase tracking-wider px-4">{t(stat.labelKey)}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {donorMilestones.map((milestone, i) => {
            const linked = milestone.campaignSlug ? campaignBySlug(milestone.campaignSlug) : null;
            return (
              <div key={i} className="bg-white border border-sand-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-baseline justify-between mb-3">
                  <span className="text-2xl font-black text-ocean-700">{`$${milestone.amount.toLocaleString(locale)}`}</span>
                  <span className="text-[11px] font-black text-stone-600 uppercase tracking-wider">{t(milestone.whenKey)}</span>
                </div>
                <p className="text-stone-600 font-semibold text-sm leading-relaxed mb-2">{t(milestone.labelKey)}</p>
                {linked ? (
                  <Link to={`/campaigns/${linked.slug}`} className="text-[11px] font-black text-ember-600 uppercase tracking-wider hover:underline">
                    {t(linked.nameKey)}
                  </Link>
                ) : null}
                <p className="text-[11px] text-stone-600 font-bold mt-2">{t(milestone.donorKey)}</p>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs text-stone-600 font-semibold mt-10">
          {t('supporters.privacyNote')}
        </p>
      </section>
    </div>
  );
}
