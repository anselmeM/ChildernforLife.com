import { useParams, Link } from 'react-router-dom';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import useContentItems from '../../hooks/useContentItems';
import { getNewsBySlug } from '../../data/news';
import { getStoryBySlug } from '../../data/impactStories';
import { useI18n } from '../../i18n/useI18n';

export default function ArticleDetail({ kind, backPath, pathPrefix }) {
  const { t } = useI18n();
  const { slug } = useParams();
  const backLabel = kind === 'news' ? t('seo.news.title') : t('seo.stories.title');

  const { items } = useContentItems(kind);
  const localArticle = kind === 'news' ? getNewsBySlug(slug) : getStoryBySlug(slug);
  const article = items.find((item) => item.slug === slug) || localArticle;

  if (!article) {
    return (
      <div className="min-h-[70vh] bg-white flex items-center justify-center px-4">
        <PageSEO title={t('article.notFoundTitle')} description={t('article.notFoundDescription')} path={`${backPath}/${slug || ''}`} />
        <div className="text-center max-w-md">
          <h1 className="display text-2xl text-ocean-900 mb-4">{t('article.notFoundTitle')}</h1>
          <p className="text-stone-600 font-medium text-sm mb-8">{t('article.notFoundMessage')}</p>
          <Button to={backPath} variant="primary">
            {t('article.backTo').replace('{label}', backLabel)}
          </Button>
        </div>
      </div>
    );
  }

  const body = Array.isArray(article.body) ? article.body : [];
  const related = items
    .filter((item) => item.slug !== article.slug && item.tag === article.tag)
    .slice(0, 3);

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://childrenforlife.com/' },
      { '@type': 'ListItem', position: 2, name: backLabel, item: `https://childrenforlife.com${backPath}` },
      { '@type': 'ListItem', position: 3, name: article.title, item: `https://childrenforlife.com/${pathPrefix}/${article.slug}` },
    ],
  };

  return (
    <div className="bg-white min-h-screen">
      <PageSEO
        title={article.title}
        description={article.excerpt || t('article.summaryOnly')}
        path={`/${pathPrefix}/${article.slug}`}
        image={article.img}
        schema={breadcrumbSchema}
      />
      <PageHero
        image={article.img}
        align="bottom"
        width="narrow"
        back={{ to: backPath, label: backLabel }}
        title={article.title}
        lede={article.excerpt || undefined}
        meta={
          <>
            <span>{article.tag}</span>
            {article.date ? <span>{article.date}</span> : null}
          </>
        }
      />

      <article className="py-12 sm:py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {body.length > 0 ? (
          body.map((paragraph, i) => (
            <p key={i} className="text-body text-stone-600 leading-relaxed mb-6">{paragraph}</p>
          ))
        ) : (
          <p className="text-body text-stone-600 leading-relaxed">{t('article.summaryOnly')}</p>
        )}

        {related.length > 0 && (
          <section className="mt-14 border-t border-sand-200 pt-10">
            <h2 className="display text-2xl text-ocean-900 mb-6">{t('article.related').replace('{label}', backLabel)}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link key={item.slug} to={`/${pathPrefix}/${item.slug}`} className="group block">
                  <img
                    loading="lazy"
                    src={item.imgCard || item.img}
                    alt={item.title}
                    className="w-full aspect-[4/3] object-cover mb-3 group-hover:opacity-90 transition-opacity"
                  />
                  <h3 className="font-lora text-base font-semibold text-ocean-900 group-hover:text-ember-700 transition-colors leading-snug">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
