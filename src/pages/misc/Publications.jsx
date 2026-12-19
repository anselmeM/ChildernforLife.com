import React from 'react';
import { useNavigate } from 'react-router-dom';
import volunteerTeam from '../../assets/volunteer_team.jpg';
import womanGift from '../../assets/woman_gift.jpg';
import familyHug from '../../assets/family_hug.jpg';
import communityGroup from '../../assets/community_group.jpg';
import volunteerWater from '../../assets/volunteer_water.jpg';
import outreachVisit from '../../assets/outreach_visit.jpg';
import giftBags from '../../assets/gift_bags.jpg';
import girlsGifts from '../../assets/girls_gifts.jpg';
import childrenGifts from '../../assets/children_gifts.jpg';
import childrenBags from '../../assets/children_bags.jpg';
import volunteerOutdoors from '../../assets/volunteer_outdoors.jpg';
import childGift from '../../assets/child_gift.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function Publications() {
  const navigate = useNavigate();
  const { t } = useI18n();

  const reports = [
    { yr: '2024–25', img: familyHug },
    { yr: '2023–24', img: communityGroup },
    { yr: '2022–23', img: volunteerWater },
    { yr: '2021–22', img: outreachVisit },
    { yr: '2020–21', img: giftBags },
    { yr: '2019–20', img: girlsGifts },
  ];

  const issues = [
    { title: t('publications.issue1Title'), desc: t('publications.issue1Desc'), img: childrenGifts },
    { title: t('publications.issue2Title'), desc: t('publications.issue2Desc'), img: childrenBags },
    { title: t('publications.issue3Title'), desc: t('publications.issue3Desc'), img: volunteerOutdoors },
    { title: t('publications.issue4Title'), desc: t('publications.issue4Desc'), img: childGift },
  ];

  return (
    <div className="bg-sand-50 min-h-screen">
      <PageSEO title={t('seo.publications.title')} description={t('seo.publications.description')} path="/publications" />
      <PageHero
        image={volunteerTeam}
        title={t('publications.title')}
        lede={t('publications.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-sand-200">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-ocean-900 mb-6 lg:mb-8 border-l-4 border-leaf-500 pl-4">{t('publications.magazineHeading')}</h2>
        <div className="bg-white border border-sand-200 rounded-feature p-8 shadow-sm flex flex-col md:flex-row gap-8 items-center max-w-4xl">
          <div className="w-full md:w-48 h-64 bg-sand-200 rounded-xl overflow-hidden shrink-0 shadow-md border-4 border-leaf-500">
            <img loading="lazy" src={womanGift} className="w-full h-full object-cover" alt={t('publications.magazineAlt')} />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-ocean-900">{t('publications.magazineTitle')}</h3>
            <p className="text-stone-600 font-medium text-sm leading-relaxed">{t('publications.magazineDesc')}</p>
            <button onClick={() => navigate('/contact')} className="bg-ocean-700 hover:bg-ocean-800 text-white px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider">{t('publications.requestCopy')}</button>
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-b border-sand-200">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-ocean-900 mb-6 lg:mb-8 border-l-4 border-sun-500 pl-4">{t('publications.reportsHeading')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6">
          {reports.map((rep, i) => (
            <div key={i} className="text-center group cursor-pointer">
              <div className="aspect-[3/4] bg-white border border-sand-200 rounded-xl overflow-hidden shadow-sm group-hover:shadow-md transition-shadow relative mb-3">
                <img loading="lazy" src={rep.img} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt={t('publications.reportAlt').replace('{year}', rep.yr)} />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
              </div>
              <h3 className="font-lora font-bold text-ocean-900 text-xs uppercase leading-snug">{t('publications.annualReport')}</h3>
              <p className="text-meta font-semibold text-ember-600">{rep.yr}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-ocean-900 mb-6 lg:mb-8 border-l-4 border-ocean-700 pl-4">{t('publications.newslettersHeading')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {issues.map((news, i) => (
            <div key={i} className="bg-white border border-sand-200 rounded-card p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-[4/3] rounded-xl overflow-hidden mb-4 border border-sand-100">
                <img loading="lazy" src={news.img} className="w-full h-full object-cover" alt={news.title} />
              </div>
              <h3 className="font-lora font-bold text-ocean-900 text-sm">{news.title}</h3>
              <p className="text-stone-600 font-medium text-xs leading-normal mt-1 mb-4">{news.desc}</p>
              <button onClick={() => navigate('/contact')} className="text-ocean-700 hover:underline font-bold text-xs uppercase">{t('publications.requestIssue')}</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
