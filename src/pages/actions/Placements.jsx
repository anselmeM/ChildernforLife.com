import React from 'react';
import { useNavigate } from 'react-router-dom';
import childBackpack from '../../assets/child_backpack.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function Placements() {
  const navigate = useNavigate();
  const { t } = useI18n();

  const placements = [
    { title: t('placements.item1Title'), loc: 'Dar es Salaam, Tanzania', dur: t('placements.duration12'), desc: t('placements.item1Desc') },
    { title: t('placements.item2Title'), loc: 'Addis Ababa, Ethiopia', dur: t('placements.duration24'), desc: t('placements.item2Desc') },
    { title: t('placements.item3Title'), loc: 'Mbeya, Tanzania', dur: t('placements.duration18'), desc: t('placements.item3Desc') },
    { title: t('placements.item4Title'), loc: 'Morogoro, Tanzania', dur: t('placements.duration12'), desc: t('placements.item4Desc') },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.placements.title')} description={t('seo.placements.description')} path="/placements" />
      <PageHero
        image={childBackpack}
        eyebrow={t('nav.takeAction')}
        title={t('placements.title')}
        lede={t('placements.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('placements.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {placements.map((p, i) => (
              <div key={i} className="bg-sand-50 border border-sand-200 rounded-2xl p-8 hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-black text-ocean-900">{p.title}</h2>
                    <span className="bg-sand-100 text-ocean-700 text-[11px] font-black px-2.5 py-1 rounded uppercase tracking-wider">{p.dur}</span>
                  </div>
                  <p className="text-ocean-700 font-bold text-sm mb-4">{p.loc}</p>
                  <p className="text-stone-600 font-semibold text-sm leading-relaxed mb-6">{p.desc}</p>
                </div>
                <button onClick={() => navigate('/volunteer')} className="bg-ocean-700 hover:bg-ocean-800 text-white px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider w-max">{t('placements.applyButton')}</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
