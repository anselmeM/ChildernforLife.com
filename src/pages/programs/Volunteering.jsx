import React from 'react';
import { useNavigate } from 'react-router-dom';
import volunteerOutdoors from '../../assets/volunteer_outdoors.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function Volunteering() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.volunteering.title')} description={t('seo.volunteering.description')} path="/programs/volunteering" />
      <PageHero
        image={volunteerOutdoors}
        eyebrow={t('nav.whatWeDo')}
        title={t('programs.volunteering.title')}
        lede={t('programs.volunteering.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('programs.volunteering.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: t('programs.volunteering.card1Title'), desc: t('programs.volunteering.card1Desc') },
              { title: t('programs.volunteering.card2Title'), desc: t('programs.volunteering.card2Desc') },
              { title: t('programs.volunteering.card3Title'), desc: t('programs.volunteering.card3Desc') }
            ].map((item, i) => (
              <div key={i} className="bg-sand-50 border border-sand-200 rounded-card p-8 shadow-sm">
                <h2 className="text-lg font-bold text-ocean-900 mb-3">{item.title}</h2>
                <p className="text-stone-600 font-medium text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="pt-6 text-center">
            <button onClick={() => navigate('/placements')} className="bg-ember-600 hover:bg-ember-700 text-white px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">{t('programs.volunteering.placementsCta')}</button>
          </div>
        </div>
      </section>
    </div>
  );
}
