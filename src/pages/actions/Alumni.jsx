import React from 'react';
import volunteerTeam from '../../assets/volunteer_team.jpg';
import womanGift from '../../assets/woman_gift.jpg';
import volunteerOutdoors from '../../assets/volunteer_outdoors.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function Alumni() {
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.alumni.title')} description={t('seo.alumni.description')} path="/alumni" />
      <PageHero
        image={volunteerTeam}
        eyebrow={t('nav.takeAction')}
        title={t('alumni.title')}
        lede={t('alumni.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          <p className="text-stone-600 text-lg font-medium leading-relaxed text-center max-w-2xl mx-auto">{t('alumni.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              { name: "Sarah Jenkins", role: t('alumni.testimonial1Role'), text: t('alumni.testimonial1Text'), img: womanGift },
              { name: "David Chen", role: t('alumni.testimonial2Role'), text: t('alumni.testimonial2Text'), img: volunteerOutdoors }
            ].map((al, i) => (
              <div key={i} className="bg-sand-50 border border-sand-200 rounded-feature p-8 flex flex-col md:flex-row gap-6 items-center">
                <div className="w-24 h-24 rounded-full overflow-hidden shrink-0 shadow-md">
                  <img loading="lazy" src={al.img} className="w-full h-full object-cover" alt={al.name} />
                </div>
                <div>
                  <p className="italic text-stone-600 font-medium text-sm leading-relaxed mb-4">"{al.text}"</p>
                  <h2 className="font-lora font-bold text-ocean-900 text-base">{al.name}</h2>
                  <p className="text-ocean-700 font-semibold text-xs">{al.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
