import { Link } from 'react-router-dom';
import boyGift from '../../assets/boy_gift.jpg';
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
        image={boyGift}
        eyebrow={t('stories.eyebrow')}
        title={t('stories.title')}
        lede={t('stories.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story) => (
            <article key={story.slug} className="border-t border-sand-200 pt-5">
              <Link to={`/stories/${story.slug}`} className="block group">
                <img
                  loading="lazy"
                  src={story.imgCard || story.img}
                  className="w-full aspect-[4/3] object-cover mb-4"
                  alt=""
                />
                <span className="text-meta font-semibold text-ember-700">{story.tag}</span>
                <h2 className="font-lora text-xl sm:text-2xl font-semibold text-ocean-900 mt-2 mb-3 leading-snug group-hover:text-ember-700 transition-colors">
                  {story.title}
                </h2>
                {story.excerpt ? (
                  <p className="text-body-sm text-stone-600 leading-relaxed mb-3">{story.excerpt}</p>
                ) : null}
                <span className="text-body-sm font-semibold text-ember-700 underline underline-offset-4">
                  {t('stories.readStory')}
                </span>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
