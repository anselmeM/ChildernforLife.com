import React from 'react';
import cleanEnergy from '../../assets/clean_energy.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Section from '../../components/ui/Section';
import { useI18n } from '../../i18n/useI18n';

export default function VolunteerFAQ() {
  const { t } = useI18n();

  const faqs = [
    { q: t('volunteerFaq.q1'), a: t('volunteerFaq.a1') },
    { q: t('volunteerFaq.q2'), a: t('volunteerFaq.a2') },
    { q: t('volunteerFaq.q3'), a: t('volunteerFaq.a3') },
    { q: t('volunteerFaq.q4'), a: t('volunteerFaq.a4') }
  ];

  return (
    <div>
      <PageSEO
        title={t('seo.volunteerFaq.title')}
        description={t('seo.volunteerFaq.description')}
        path="/volunteer-faq"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: { '@type': 'Answer', text: faq.a },
          })),
        }}
      />

      <PageHero
        image={cleanEnergy}
        eyebrow={t('nav.takeAction')}
        title={t('volunteerFaq.title')}
        lede={t('volunteerFaq.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <Section width="narrow">
        <dl className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="border-b border-sand-200 pb-6">
              <dt className="mb-3 flex items-center text-lg font-black text-ocean-900">
                <span className="mr-2 text-ocean-700" aria-hidden="true">
                  Q:
                </span>
                {faq.q}
              </dt>
              <dd className="pl-6 text-[14.5px] font-semibold leading-relaxed text-stone-600">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}
