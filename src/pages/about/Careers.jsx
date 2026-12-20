import { useRef, useState } from 'react';
import childrenJoy from '../../assets/children_joy.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import CareerApplyForm from '../../components/CareerApplyForm';
import { OPENINGS, POSITION_OPTIONS } from '../../data/openings';
import { useI18n } from '../../i18n/useI18n';

export default function Careers() {
  const { t } = useI18n();
  const [position, setPosition] = useState(POSITION_OPTIONS[POSITION_OPTIONS.length - 1]);
  const formRef = useRef(null);

  const applyFor = (title) => {
    setPosition(title);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.careers.title')} description={t('seo.careers.description')} path="/about/careers" />
      <PageHero
        image={childrenJoy}
        eyebrow={t('nav.about')}
        title={t('careers.title')}
        lede={t('careers.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-lede text-stone-600 font-medium leading-relaxed max-w-3xl">
            {t('careers.intro')}
          </p>
          <div className="bg-sand-50 border border-sand-200 rounded-panel p-6 sm:p-8 space-y-6">
            <h2 className="display text-2xl text-ocean-900">{t('careers.openingsHeading')}</h2>
            <div className="divide-y divide-sand-200">
              {OPENINGS.map((job) => (
                <div key={job.title} className="py-4 flex flex-wrap justify-between items-center gap-4 first:pt-0 last:pb-0">
                  <div>
                    <h3 className="font-lora text-lg font-semibold text-ocean-900">{t(job.titleKey)}</h3>
                    <p className="text-meta text-stone-600 mt-1">
                      {job.loc === 'Remote' ? t('careers.remote') : job.loc} • {t(job.typeKey)}
                    </p>
                  </div>
                  <Button type="button" variant="primary" size="sm" onClick={() => applyFor(job.title)}>
                    {t('careers.applyNow')}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div ref={formRef} className="scroll-mt-24 max-w-2xl mx-auto">
            {/* key remounts the form so the position select reflects the job chosen above */}
            <CareerApplyForm key={position} initialPosition={position} />
          </div>
        </div>
      </section>
    </div>
  );
}
