import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ChevronRight, Heart, Leaf, ShieldCheck } from 'lucide-react';
import AfricaMap from '../../AfricaMap';
import { getCountry } from '../../data/countries';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';
import cusoEffectSoap from '../../assets/cuso_effect_soap.jpg';
import ugirlsGraduation from '../../assets/ugirls_graduation.jpg';

export default function CountryPage() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { slug } = useParams();
  const [activeTabIdx, setActiveTabIdx] = useState(0);

  const data = getCountry(slug);
  const countryName = t(data.nameKey);
  const activeSolution = data.solutions[activeTabIdx] || data.solutions[0];

  return (
    <div className="bg-white min-h-screen relative overflow-hidden">
      <PageSEO title={countryName} description={t(data.subtitleKey)} path={`/regions/${slug}`} />
      <PageHero
        image={data.bg}
        align="bottom"
        height="tall"
        overlayClassName="bg-gradient-to-t from-black/80 via-black/40 to-transparent"
        back={{ to: '/regions/where', label: t('nav.whereWeWork') }}
        title={countryName}
        titleClassName="text-3xl sm:text-5xl lg:text-7xl"
        lede={t(data.subtitleKey)}
      >
        <div className="mt-8 h-8 w-1 rounded-full bg-ember-600" aria-hidden="true" />
      </PageHero>

      {/* Map & Overlapping Impact Card Section */}
      <div className="relative bg-white pb-24 pt-32 lg:pt-0">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute inset-0 opacity-60 flex items-center justify-center scale-[2.2] transform translate-y-24 -translate-x-24">
             <AfricaMap activeCountry={slug} />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7"></div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end lg:-mt-72">
            <div className="bg-sand-50 rounded-[32px] lg:rounded-[40px] shadow-2xl pt-8 lg:pt-12 px-6 lg:px-10 pb-8 lg:pb-10 w-full max-w-[420px] min-h-0 lg:min-h-[780px] relative border border-white overflow-hidden flex flex-col justify-between">
              <div>
                <div className="absolute top-8 left-8">
                  <div className="w-6 h-6 rounded-full bg-maize-400/30 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-maize-400"></div>
                  </div>
                </div>
                <h2 className="text-center text-xl sm:text-2xl lg:text-3xl font-black text-ocean-900 mb-6 lg:mb-8 mt-2">{t('country.effectHeading').replace('{name}', countryName)}</h2>
                <div className="flex justify-center mb-8 relative z-10">
                  <div className="w-44 h-44 rounded-full overflow-hidden shadow-md border-4 border-white">
                    <img loading="lazy" src={cusoEffectSoap} className="w-full h-full object-cover" alt={t('country.impactAlt')} />
                  </div>
                </div>
              </div>

              <div className="relative pt-2 pb-4">
                <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-sun-500/30 transform -translate-x-1/2"></div>
                <div className="grid grid-cols-2 gap-x-6 gap-y-8 relative z-10">
                  <div className="text-left pr-2">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-ember-600 mb-2 tracking-tighter">{data.stats.partners}</div>
                    <p className="text-ocean-900 text-[10.5px] leading-relaxed font-bold">
                      {t('country.statPartners').replace('{name}', countryName)}
                    </p>
                  </div>
                  <div className="text-left pl-2">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-ember-600 mb-2 tracking-tighter">{data.stats.volunteers}</div>
                    <p className="text-ocean-900 text-[10.5px] leading-relaxed font-bold">
                      {t('country.statVolunteers')}
                    </p>
                  </div>
                  <div className="text-left pr-2">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-ember-600 mb-2 tracking-tighter">{data.stats.trained}</div>
                    <p className="text-ocean-900 text-[10.5px] leading-relaxed font-bold">
                      {t('country.statTrained')}
                    </p>
                  </div>
                  <div className="text-left pl-2">
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-black text-ember-600 mb-2 tracking-tighter">{data.stats.lives}</div>
                    <p className="text-ocean-900 text-[10.5px] leading-relaxed font-bold">
                      {t('country.statLives')}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-6">
                <button
                  onClick={() => navigate('/donate')}
                  className="bg-maize-400 hover:bg-maize-500 text-ocean-900 font-black py-3.5 px-12 rounded-full uppercase text-xs tracking-widest shadow-md transition-colors w-full text-center"
                >
                  {t('nav.donate')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Locally-Led Solutions */}
      <div className="bg-sand-50 py-12 sm:py-20 lg:py-24 relative z-20 border-t border-b border-sand-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-ocean-900 mb-4">{t('country.solutionsTitle')}</h2>
            <p className="text-stone-600 font-semibold text-sm leading-relaxed max-w-3xl mx-auto">
              {t('country.solutionsIntro').replace('{name}', countryName)}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col space-y-4">
              {data.solutions.map((sol, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveTabIdx(idx)}
                  className={`text-left p-6 rounded-2xl transition-all font-bold text-sm flex items-center justify-between border ${
                    activeTabIdx === idx
                      ? 'bg-ocean-600 text-white border-transparent shadow-lg'
                      : 'bg-white text-ocean-600 border-ocean-600/20 hover:bg-sand-100 hover:border-ocean-600/40'
                  }`}
                >
                  <span className="pr-4 leading-relaxed">{t(sol.tabKey)}</span>
                  {activeTabIdx === idx && (
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 ml-2">
                      <ChevronRight size={16} className="text-ocean-600 stroke-[3]" />
                    </div>
                  )}
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 flex flex-col">
              <div className="rounded-3xl overflow-hidden shadow-lg mb-8">
                <img
                  loading="lazy"
                  src={activeSolution.img || data.bg}
                  className="w-full h-[360px] object-cover"
                  alt={t('country.solutionAlt')}
                />
              </div>
              <div className="pl-2">
                <h3 className="text-2xl font-black text-ocean-900 leading-snug mb-4">{t(activeSolution.titleKey)}</h3>
                <p className="text-stone-600 font-semibold text-sm leading-relaxed mb-6">{t(activeSolution.descKey)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Partnership Grid */}
      <section className="bg-white py-12 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-black text-ocean-900 mb-2">{t('country.partnershipTitle')}</h3>
          <p className="text-stone-600 font-semibold text-xs mb-12">{t('country.partnershipText')}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div key={idx} className="relative bg-white border border-sand-200 rounded-2xl aspect-[3/2] flex items-center justify-center p-6 shadow-sm transition-all">
                <div className="w-16 h-16 rounded-full bg-sand-50 flex items-center justify-center border border-sand-100">
                  <ShieldCheck size={24} className="text-sand-200" />
                </div>
                <div className="absolute bottom-3 right-3 w-1.5 h-1.5 rounded-full bg-ember-600"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Voices of Change */}
      <section className="py-12 sm:py-20 lg:py-24 bg-sand-50 relative overflow-hidden">
        <div className="absolute right-0 top-10 w-4 h-12 bg-sand-200 rounded-l-md"></div>
        <div className="absolute right-0 top-1/2 w-4 h-12 bg-sand-200 rounded-l-md"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-3">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-ocean-900 leading-tight mb-4">{t('country.voicesTitle').replace('{name}', countryName)}</h2>
              <p className="text-stone-400 font-bold text-[10px] uppercase tracking-widest mb-8">{t('country.voicesEyebrow')}</p>
              <Link to="/impact-stories" className="inline-flex items-center text-ocean-700 font-black text-[10px] uppercase tracking-widest hover:underline">
                {t('country.seeAllStories')}
              </Link>
            </div>

            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-6">
              {data.voices.map((voice, idx) => (
                <div key={idx} className={`${idx === 0 ? 'bg-sand-100' : 'bg-maize-400'} rounded-3xl p-10 relative`}>
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-sm">
                      <img loading="lazy" src={data.bg} className="w-full h-full object-cover" alt="" />
                    </div>
                  </div>
                  <p className="font-bold text-ocean-900 text-xs leading-relaxed mb-8">
                    "{t(voice.textKey)}"
                  </p>
                  <p className="font-black text-[9px] text-ocean-700 uppercase tracking-widest">{t(voice.nameKey)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Force For Good Banner */}
      <section className="relative h-[400px] flex items-center">
        <div className="absolute inset-0 w-full h-full">
          <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${ugirlsGraduation})` }}></div>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="bg-white rounded-3xl p-10 max-w-sm shadow-2xl text-center">
            <h3 className="text-2xl font-black text-ocean-900 mb-3">{t('country.forceTitle')}</h3>
            <p className="text-stone-600 font-semibold text-[11px] leading-relaxed mb-8 px-4">
              {t('country.forceText')}
            </p>
            <button onClick={() => navigate('/donate')} className="bg-maize-400 hover:bg-maize-500 text-ocean-900 font-black py-3 px-8 rounded-full uppercase text-[10px] tracking-widest shadow-md transition-colors">
              {t('nav.donate')}
            </button>
            <p className="text-stone-400 font-bold text-[9px] uppercase tracking-widest mt-6">{t('country.forceSmall')}</p>
          </div>
        </div>
      </section>

      {/* Take The Next Step */}
      <section className="py-12 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-black text-ocean-900 mb-12">{t('country.nextStepTitle')}</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-sand-50 rounded-3xl p-10 flex flex-col items-center justify-between text-center hover:shadow-lg transition-shadow border border-sand-100">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-ember-600">
                <Heart size={24} />
              </div>
              <h4 className="font-black text-ocean-900 text-base mb-3">{t('country.nextStocksTitle')}</h4>
              <p className="text-stone-600 font-semibold text-[11px] leading-relaxed mb-8">{t('country.nextStocksText')}</p>
              <button onClick={() => navigate('/donate/stocks')} className="text-ember-600 font-black uppercase text-[10px] tracking-widest hover:underline">{t('country.learnMore')}</button>
            </div>
            <div className="bg-sand-50 rounded-3xl p-10 flex flex-col items-center justify-between text-center hover:shadow-lg transition-shadow border border-sand-100">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-leaf-500">
                <Leaf size={24} />
              </div>
              <h4 className="font-black text-ocean-900 text-base mb-3">{t('country.nextFundraiseTitle')}</h4>
              <p className="text-stone-600 font-semibold text-[11px] leading-relaxed mb-8">{t('country.nextFundraiseText')}</p>
              <button onClick={() => navigate('/fundraise')} className="text-ember-600 font-black uppercase text-[10px] tracking-widest hover:underline">{t('country.startCampaign')}</button>
            </div>
            <div className="bg-sand-50 rounded-3xl p-10 flex flex-col items-center justify-between text-center hover:shadow-lg transition-shadow border border-sand-100">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm mb-6 text-ocean-700">
                <ShieldCheck size={24} />
              </div>
              <h4 className="font-black text-ocean-900 text-base mb-3">{t('country.nextLegacyTitle')}</h4>
              <p className="text-stone-600 font-semibold text-[11px] leading-relaxed mb-8">{t('country.nextLegacyText')}</p>
              <button onClick={() => navigate('/leave-legacy')} className="text-ember-600 font-black uppercase text-[10px] tracking-widest hover:underline">{t('country.learnMore')}</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}