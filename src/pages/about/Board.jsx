import React from 'react';
import communityCare from '../../assets/community_care.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function Board() {
  const { t } = useI18n();

  const members = [
    { name: 'Hon. Arthur Pendelton', role: t('board.member1Role'), desc: t('board.member1Desc') },
    { name: 'Elena Rostova', role: t('board.member2Role'), desc: t('board.member2Desc') },
    { name: 'Samuel Wambua', role: t('board.member3Role'), desc: t('board.member3Desc') },
    { name: 'Claire Dupont', role: t('board.member4Role'), desc: t('board.member4Desc') },
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.board.title')} description={t('seo.board.description')} path="/about/board" />
      <PageHero
        image={communityCare}
        eyebrow={t('nav.about')}
        title={t('board.title')}
        lede={t('board.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">{t('board.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {members.map((b) => (
              <div key={b.name} className="bg-sand-50 border border-sand-200 rounded-card p-8 shadow-sm">
                <h2 className="font-lora font-bold text-ocean-900 text-lg mb-1">{b.name}</h2>
                <p className="text-eyebrow text-ocean-700 font-semibold uppercase mb-3">{b.role}</p>
                <p className="text-stone-600 font-medium text-xs leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
