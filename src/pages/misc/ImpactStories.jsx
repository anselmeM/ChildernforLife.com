import React from 'react';
import { Link } from 'react-router-dom';
import heroStudents from '../../assets/hero_students.jpg';
import useContentItems from '../../hooks/useContentItems';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import { useI18n } from '../../i18n/useI18n';

export default function ImpactStories() {
  const { t } = useI18n();
  const { items: stories } = useContentItems('stories');

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.stories.title')} description={t('seo.stories.description')} path="/impact-stories" />
      <PageHero
        image={heroStudents}
        eyebrow={t('stories.eyebrow')}
        title={t('stories.title')}
        lede={t('stories.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {stories.map((story) => (
            <Link key={story.slug} to={`/stories/${story.slug}`} className="bg-white border border-sand-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow flex flex-col justify-between group">
              <div>
                <picture>
                  <source srcSet={story.imgCard} type="image/webp" />
                  <img loading="lazy" src={story.img} className="w-full h-52 object-cover" alt={story.title} />
                </picture>
                <div className="p-6">
                  <span className="text-[11px] font-black text-ocean-700 uppercase tracking-widest bg-sand-100 px-2.5 py-1 rounded">{story.tag}</span>
                  <h2 className="text-xl font-black text-ocean-900 mt-4 mb-2 group-hover:text-ocean-700 transition-colors">{story.title}</h2>
                  <p className="text-stone-600 font-semibold text-xs leading-relaxed">{story.excerpt}</p>
                </div>
              </div>
              <div className="p-6 pt-0">
                <span className="text-ocean-700 font-black text-xs uppercase tracking-wider group-hover:underline">{t('stories.readStory')}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
