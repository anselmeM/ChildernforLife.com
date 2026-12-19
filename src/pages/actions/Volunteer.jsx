import React from 'react';
import volunteersArrival from '../../assets/volunteers_arrival.jpg';
import PageSEO from '../../components/PageSEO';
import VolunteerApplyForm from '../../components/VolunteerApplyForm';
import PageHero from '../../components/ui/PageHero';
import Section from '../../components/ui/Section';
import { useI18n } from '../../i18n/useI18n';

export default function Volunteer() {
  const { t } = useI18n();

  return (
    <div>
      <PageSEO title={t('seo.volunteer.title')} description={t('seo.volunteer.description')} path="/volunteer" />

      <PageHero
        image={volunteersArrival}
        eyebrow={t('nav.takeAction')}
        title={t('volunteer.title')}
        lede={t('volunteer.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <Section width="narrow">
        <p className="mb-10 text-center text-lg font-medium leading-relaxed text-stone-600">
          {t('volunteer.intro')}
        </p>
        <VolunteerApplyForm />
      </Section>
    </div>
  );
}
