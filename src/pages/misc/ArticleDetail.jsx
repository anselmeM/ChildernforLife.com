import { useNavigate, useParams, Link } from 'react-router-dom';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import useContentItems from '../../hooks/useContentItems';
import { getNewsBySlug } from '../../data/news';
import { getStoryBySlug } from '../../data/impactStories';
import { useI18n } from '../../i18n/useI18n';

export default function ArticleDetail({ kind, backPath, pathPrefix }) {
  const navigate = useNavigate();
  const { t } = useI18n();
  const { slug } = useParams();
  const backLabel = kind === 'news' ? t('seo.news.title') : t('seo.stories.title');

  const { items } = useContentItems(kind);
  const localArticle = kind === 'news' ? getNewsBySlug(slug) : getStoryBySlug(slug);
  // CMS items (when configured) take precedence; local data covers slugs that
  // only exist in the repo.
  const article = items.find((item) => item.slug === slug) || localArticle;

  if (!article) {
    return (
      <div className="min-h-[70vh] bg-white flex items-center justify-center px-4">
        <PageSEO title={t('article.notFoundTitle')} description={t('article.notFoundDescription')} path={`${backPath}/${slug || ''}`} />
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-ocean-900 mb-4">{t('article.notFoundTitle')}</h1>
          <p className="text-stone-600 font-medium text-sm mb-8">{t('article.notFoundMessage')}</p>
          <button onClick={() => navigate(backPath)} className="bg-ocean-700 text-white px-8 py-3 rounded-full font-bold hover:bg-ocean-800 text-xs uppercase tracking-widest">
            {t('article.backTo').replace('{label}', backLabel)}
          </button>
        </div>
      </div>
    );
  }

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
        description={article.excerpt}
        path={`/${pathPrefix}/${article.slug}`}
        image={article.img}
        schema={breadcrumbSchema}
      />
      <PageHero
        image={article.img}
        align="bottom"
        width="narrow"
        overlayClassName="bg-ocean-700/70"
        back={{ to: backPath, label: backLabel }}
        title={article.title}
        lede={article.excerpt || undefined}
        meta={
          <>
            <span className="rounded bg-sun-500/15 px-2.5 py-1 font-semibold text-ember-700">{article.tag}</span>
            {article.date ? <span className="text-white/85">{article.date}</span> : null}
          </>
        }
      />

      <article className="py-12 sm:py-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {article.body.map((paragraph, i) => (
          <p key={i} className="text-stone-600 leading-relaxed text-base mb-6">{paragraph}</p>
        ))}

        {related.length > 0 && (
          <section className="mt-14 border-t border-sand-100 pt-10">
            <h2 className="text-eyebrow font-semibold text-ocean-700 uppercase mb-6">{t('article.related').replace('{label}', backLabel)}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((item) => (
                <Link key={item.slug} to={`/${pathPrefix}/${item.slug}`} className="group block">
                  <picture>
                    <source srcSet={item.imgCard} type="image/webp" />
                    <img loading="lazy" src={item.img} alt={item.title} className="w-full h-32 object-cover rounded-xl mb-3 group-hover:opacity-90 transition-opacity" />
                  </picture>
                  <h3 className="text-sm font-bold text-ocean-900 group-hover:text-ocean-700 transition-colors leading-snug">{item.title}</h3>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </div>
  );
}
