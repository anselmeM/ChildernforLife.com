import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import suppliesArrival from '../../assets/supplies_arrival.jpg';
import useContentItems from '../../hooks/useContentItems';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Button from '../../components/ui/Button';
import { useI18n } from '../../i18n/useI18n';

const PAGE_SIZE = 9;

export default function News() {
  const { t } = useI18n();
  const [isRefinerOpen, setIsRefinerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');
  const [page, setPage] = useState(1);

  const { items: allNews } = useContentItems('news');
  const newsTags = ['All', ...new Set(allNews.map((n) => n.tag))];

  const filteredNews = allNews.filter(news => {
    const matchesSearch = news.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'All' || news.tag === selectedTag;
    return matchesSearch && matchesTag;
  });

  const handleClearAll = () => {
    setSearchQuery('');
    setSelectedTag('All');
    setPage(1);
  };

  // Reset to the first page whenever the filters change.
  useEffect(() => {
    setPage(1);
  }, [searchQuery, selectedTag]);

  const totalPages = Math.max(1, Math.ceil(filteredNews.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pagedNews = filteredNews.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title={t('seo.news.title')} description={t('seo.news.description')} path="/news" />
      <PageHero
        image={suppliesArrival}
        title={t('news.title')}
        lede={t('news.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-4">
        <div className="border-y border-sand-200 py-4 flex justify-between items-center text-sm text-ocean-900">
          <button
            type="button"
            onClick={() => setIsRefinerOpen(!isRefinerOpen)}
            className="hover:text-ember-700 flex items-center gap-2 font-medium"
          >
            <span>{isRefinerOpen ? t('news.hideOptions') : t('news.refineSearch')}</span>
            {(searchQuery !== '' || selectedTag !== 'All') && (
              <span className="w-2 h-2 rounded-full bg-ember-600" aria-hidden="true" />
            )}
          </button>
          <button type="button" onClick={handleClearAll} className="hover:text-ember-700 text-stone-600 font-medium">
            {t('news.clearAll')}
          </button>
        </div>

        {isRefinerOpen && (
          <div className="motion-menu border border-sand-200 rounded-panel p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
              <div>
                <label htmlFor="news-search" className="block text-eyebrow font-semibold text-stone-600 mb-2">{t('news.searchLabel')}</label>
                <input
                  id="news-search"
                  type="text"
                  placeholder={t('news.searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full border border-sand-200 rounded-control px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-ocean-900 bg-white"
                />
              </div>
              <div className="lg:col-span-2">
                <fieldset>
                  <legend className="block text-eyebrow font-semibold text-stone-600 mb-2">{t('news.filterLegend')}</legend>
                  <div role="group" className="flex flex-wrap gap-2">
                    {newsTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => setSelectedTag(tag)}
                        className={`px-3 py-1.5 rounded-control text-sm font-medium border transition-colors ${
                          selectedTag === tag
                            ? 'bg-ocean-900 border-ocean-900 text-white'
                            : 'bg-white border-sand-200 text-stone-600 hover:border-ocean-900 hover:text-ocean-900'
                        }`}
                      >
                        {tag === 'All' ? t('news.allTag') : tag}
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>
          </div>
        )}
      </div>

      <section className="py-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredNews.length === 0 ? (
          <div className="border border-sand-200 rounded-panel p-12 text-center text-stone-600 font-medium max-w-md mx-auto">
            {t('news.emptyState')}
          </div>
        ) : (
          <div className="divide-y divide-sand-200 border-y border-sand-200">
            {pagedNews.map((news) => (
              <article key={news.slug} className="py-6">
                <Link to={`/news/${news.slug}`} className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-start group">
                  <div className="sm:col-span-4">
                    <img
                      loading="lazy"
                      src={news.imgCard || news.img}
                      className="w-full aspect-[4/3] object-cover"
                      alt=""
                    />
                  </div>
                  <div className="sm:col-span-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-meta text-stone-600 mb-2">
                      <span className="text-ember-700 font-semibold">{news.tag}</span>
                      <span>{news.date}</span>
                    </div>
                    <h2 className="font-lora text-xl sm:text-2xl font-semibold text-ocean-900 mb-2 group-hover:text-ember-700 transition-colors">
                      {news.title}
                    </h2>
                    {news.excerpt ? (
                      <p className="text-sm text-stone-600 leading-relaxed mb-3">{news.excerpt}</p>
                    ) : null}
                    <span className="text-sm font-semibold text-ember-700 underline underline-offset-4">
                      {t('news.readArticle')}
                    </span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}

        <div className="flex items-center justify-center gap-6 mt-10 text-sm text-ocean-900">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage <= 1}
            aria-label={t('news.previousPage')}
            className="border border-sand-200 w-10 h-10 rounded-control flex items-center justify-center hover:bg-sand-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <span aria-live="polite">{t('news.pageOf').replace('{current}', currentPage).replace('{total}', totalPages)}</span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage >= totalPages}
            aria-label={t('news.nextPage')}
            className="border border-sand-200 w-10 h-10 rounded-control flex items-center justify-center hover:bg-sand-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </section>

      <section className="bg-sand-50 border-t border-sand-200 py-14 text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="display text-2xl text-ocean-900 mb-3">{t('news.shareTitle')}</h2>
          <p className="text-sm text-stone-600 leading-relaxed mb-6">{t('news.shareText')}</p>
          <Button href="mailto:info@childrenforlife.com?subject=Story%20for%20Children%20for%20Life" variant="primary">
            {t('news.submitStory')}
          </Button>
        </div>
      </section>
    </div>
  );
}
