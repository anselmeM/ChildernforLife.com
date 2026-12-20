import elderGifts from '../../assets/elder_gifts.jpg';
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
    { q: t('volunteerFaq.q4'), a: t('volunteerFaq.a4') },
  ];

  return (
    <div className="bg-white">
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
        image={elderGifts}
        eyebrow={t('nav.takeAction')}
        title={t('volunteerFaq.title')}
        lede={t('volunteerFaq.subtitle')}
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <Section width="narrow">
        <dl className="space-y-6">
          {faqs.map((faq) => (
            <div key={faq.q} className="border-b border-sand-200 pb-6">
              <dt className="mb-3 font-lora text-lg font-semibold text-ocean-900">{faq.q}</dt>
              <dd className="text-body font-medium leading-relaxed text-stone-600">{faq.a}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}
