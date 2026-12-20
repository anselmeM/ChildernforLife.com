import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/useI18n';
import { subscribeToNewsletter } from '../lib/newsletter';
import { newsItems } from '../data/news';
import PageSEO from '../components/PageSEO';
import Button from '../components/ui/Button';
import Figure from '../components/ui/Figure';
import communityGroupFull from '../assets/community_group.full.webp';
import childrenGifts from '../assets/children_gifts.jpg';
import childGift from '../assets/child_gift.jpg';
import childrenBags from '../assets/children_bags.jpg';
import volunteersTree from '../assets/volunteers_tree.jpg';

export default function Home() {
  const { t } = useI18n();
  const [formFirstName, setFormFirstName] = useState('');
  const [formLastName, setFormLastName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formStatus, setFormStatus] = useState('');
  const [formError, setFormError] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    setFormError('');

    const result = await subscribeToNewsletter({
      email: formEmail,
      name: `${formFirstName} ${formLastName}`.trim(),
    });

    if (result.ok) {
      setFormStatus('sent');
      setFormFirstName('');
      setFormLastName('');
      setFormEmail('');
    } else {
      setFormStatus('error');
      setFormError(result.errorKey ? t(result.errorKey) : result.error);
    }
  };

  const gallery = [
    { src: childrenGifts, caption: t('home.galleryAlt1') },
    { src: childGift, caption: t('home.galleryAlt2') },
    { src: childrenBags, caption: t('home.galleryAlt3') },
    { src: volunteersTree, caption: t('home.galleryAlt4') },
  ];

  const funds = [
    { pct: '75%', labelKey: 'accountability.fund1Label' },
    { pct: '10%', labelKey: 'accountability.fund2Label' },
    { pct: '15%', labelKey: 'accountability.fund3Label' },
  ];

  return (
    <div className="bg-sand-50">
      <PageSEO
        title={t('seo.home.title')}
        description={t('seo.home.description')}
        schema={{
          '@type': 'WebSite',
          name: 'Children for Life',
          url: 'https://childrenforlife.com',
          publisher: { '@id': 'https://childrenforlife.com/#organization' },
        }}
      />

      {/* Hero: editorial split with natural photo */}
      <section className="bg-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="motion-page lg:col-span-5">
              <h1 className="display text-4xl sm:text-5xl lg:text-6xl text-ocean-900 mb-5">
                {t('home.heroTitle')}
              </h1>
              <p className="text-lede text-stone-600 font-medium leading-relaxed max-w-xl mb-8">
                {t('home.heroIntro')}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mb-8">
                <Button to="/donate" variant="primary" size="lg">
                  {t('nav.donate')}
                </Button>
                <Button to="/about/who" variant="quiet">
                  {t('nav.who')}
                </Button>
              </div>
              <p className="text-meta text-stone-600">{t('home.trustRegistered')}</p>
            </div>

            <div className="lg:col-span-7">
              <Figure
                src={communityGroupFull}
                alt=""
                caption={t('home.heroPhotoCaption')}
                ratio="aspect-[4/3]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="border-t border-sand-200 bg-white py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="display text-2xl sm:text-3xl text-ocean-900 mb-4">{t('nav.who')}</h2>
          <p className="text-body text-stone-600 font-medium leading-relaxed mb-6">
            {t('home.welcomeBody')}
          </p>
          <Button to="/about/who" variant="quiet">
            {t('nav.about')}
          </Button>
        </div>
      </section>

      {/* Verified allocation facts (from the organisation's governance policy) */}
      <section className="border-t border-sand-200 bg-sand-50 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="display text-2xl sm:text-3xl text-ocean-900">{t('home.fundsTitle')}</h2>
            </div>
            <dl className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {funds.map((item) => (
                <div key={item.pct} className="border-t border-ocean-900/25 pt-4">
                  <dt className="font-lora text-4xl sm:text-5xl font-semibold text-ocean-900 mb-2">{item.pct}</dt>
                  <dd className="text-sm text-stone-600 leading-relaxed">{t(item.labelKey)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Latest updates: real dated news entries as an editorial list */}
      <section className="border-t border-sand-200 bg-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <h2 className="display text-2xl sm:text-3xl text-ocean-900">{t('home.whatsNew')}</h2>
            <Link to="/news" className="text-sm font-semibold text-ember-700 underline underline-offset-4 hover:text-ember-600">
              {t('home.allNews')}
            </Link>
          </div>
          <div className="divide-y divide-sand-200 border-y border-sand-200">
            {newsItems.slice(0, 3).map((item) => (
              <article key={item.slug} className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 py-5 items-baseline">
                <time className="sm:col-span-3 text-meta text-stone-600">{item.date}</time>
                <h3 className="sm:col-span-7 font-lora text-xl sm:text-2xl font-semibold text-ocean-900 leading-snug">
                  <Link to={`/news/${item.slug}`} className="hover:text-ember-700 transition-colors">
                    {item.title}
                  </Link>
                </h3>
                <div className="sm:col-span-2 sm:text-right">
                  <Link to={`/news/${item.slug}`} className="text-sm font-semibold text-ember-700 underline underline-offset-4 hover:text-ember-600">
                    {t('home.readUpdate')}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* From the Field gallery with captions */}
      <section className="border-t border-sand-200 bg-sand-50 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
            <h2 className="display text-2xl sm:text-3xl text-ocean-900">{t('home.fromTheField')}</h2>
            <Link to="/impact-stories" className="text-sm font-semibold text-ember-700 underline underline-offset-4 hover:text-ember-600">
              {t('home.moreStories')}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-8">
            {gallery.map((photo) => (
              <Figure key={photo.src} src={photo.src} alt="" caption={photo.caption} ratio="aspect-[4/3]" />
            ))}
          </div>
        </div>
      </section>

      {/* Flat CTA band */}
      <section className="bg-ocean-900 text-sand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl">
            <h2 className="display text-2xl sm:text-3xl lg:text-4xl text-white mb-4">
              {t('home.ctaTitle')}
            </h2>
            <p className="text-lede text-sand-100 font-medium leading-relaxed mb-8">
              {t('home.ctaBody')}
            </p>
            <Button to="/donate" variant="accent" size="lg">
              {t('home.ctaDonate')}
            </Button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="action" className="border-t border-sand-200 bg-white py-14 sm:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="display text-2xl sm:text-3xl text-ocean-900 mb-3">{t('home.impactDelivered')}</h2>
          <p className="text-body text-stone-600 font-medium leading-relaxed mb-8">
            {t('home.impactDeliveredSub')}
          </p>

          <form className="space-y-5" onSubmit={handleSubscribe}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="newsletter-firstname" className="block text-sm font-medium text-stone-600 mb-1.5">{t('home.firstNameRequired')}</label>
                <input id="newsletter-firstname" type="text" required value={formFirstName} onChange={(e) => setFormFirstName(e.target.value)} className="w-full border border-sand-200 rounded-control px-3.5 py-2.5 focus:outline-none focus:border-ocean-900 bg-white text-ocean-900" />
              </div>
              <div>
                <label htmlFor="newsletter-lastname" className="block text-sm font-medium text-stone-600 mb-1.5">{t('home.lastNameRequired')}</label>
                <input id="newsletter-lastname" type="text" required value={formLastName} onChange={(e) => setFormLastName(e.target.value)} className="w-full border border-sand-200 rounded-control px-3.5 py-2.5 focus:outline-none focus:border-ocean-900 bg-white text-ocean-900" />
              </div>
            </div>
            <div>
              <label htmlFor="newsletter-email" className="block text-sm font-medium text-stone-600 mb-1.5">{t('home.emailRequired')}</label>
              <input id="newsletter-email" type="email" required value={formEmail} onChange={(e) => setFormEmail(e.target.value)} className="w-full border border-sand-200 rounded-control px-3.5 py-2.5 focus:outline-none focus:border-ocean-900 bg-white text-ocean-900" />
            </div>
            {formStatus === 'sent' && <p role="status" className="text-success-700 font-semibold text-sm">{t('home.subscribed')}</p>}
            {formStatus === 'error' && <p role="alert" className="text-danger-600 font-semibold text-sm">{formError}</p>}
            <div className="pt-2">
              <Button type="submit" variant="primary" disabled={formStatus === 'sending'}>
                {formStatus === 'sending' ? t('home.sending') : t('home.submit')}
              </Button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
