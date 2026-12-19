import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import suppliesArrival from '../../assets/supplies_arrival.jpg';
import useContentItems from '../../hooks/useContentItems';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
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
    <div className="bg-sand-50 min-h-screen">
      <PageSEO title={t('seo.news.title')} description={t('seo.news.description')} path="/news" />
      <PageHero
        image={suppliesArrival}
        title={t('news.title')}
        lede={t('news.lede')}
        overlayClassName="bg-ocean-700/60"
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-4">
        <div className="bg-white border border-sand-200 rounded-2xl p-5 flex justify-between items-center text-sm font-bold text-ocean-700 shadow-sm">
          <button onClick={() => setIsRefinerOpen(!isRefinerOpen)} className="hover:underline flex items-center space-x-1.5 focus:outline-none uppercase tracking-wider text-xs font-black">
            <span>{isRefinerOpen ? t('news.hideOptions') : t('news.refineSearch')}</span>
            {(searchQuery !== '' || selectedTag !== 'All') && (
              <span className="w-2.5 h-2.5 rounded-full bg-ember-600"></span>
            )}
          </button>
          <button onClick={handleClearAll} className="hover:underline text-stone-600 focus:outline-none uppercase tracking-wider text-xs font-black">{t('news.clearAll')}</button>
        </div>

        {isRefinerOpen && (
          <div className="bg-white border border-sand-200 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
              <div className="lg:col-span-1">
                <label htmlFor="news-search" className="block text-[10.5px] font-black text-stone-600 uppercase tracking-widest mb-2">{t('news.searchLabel')}</label>
                <input id="news-search" type="text" placeholder={t('news.searchPlaceholder')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full border border-sand-200 rounded-xl px-4 py-2.5 text-xs font-bold focus:outline-none focus:border-ocean-700 bg-sand-50/50" />
              </div>
              <div className="lg:col-span-2">
                <fieldset>
                  <legend className="block text-[10.5px] font-black text-stone-600 uppercase tracking-widest mb-2">{t('news.filterLegend')}</legend>
                  <div role="group" className="flex flex-wrap gap-2">
                    {newsTags.map(tag => (
                      <button key={tag} onClick={() => setSelectedTag(tag)} className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider transition-all border ${selectedTag === tag ? 'bg-ocean-700 border-ocean-700 text-white shadow-sm' : 'bg-white border-sand-200 text-stone-600 hover:border-ocean-700 hover:text-ocean-700'}`}>{tag === 'All' ? t('news.allTag') : tag}</button>
                    ))}
                  </div>
                </fieldset>
              </div>
            </div>
          </div>
        )}
      </div>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredNews.length === 0 ? (
          <div className="bg-white border border-sand-200 rounded-3xl p-12 text-center text-stone-600 font-semibold shadow-sm max-w-md mx-auto">{t('news.emptyState')}</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pagedNews.map((news) => (
              <Link key={news.slug} to={`/news/${news.slug}`} className="bg-white border border-sand-200 rounded-2xl overflow-hidden hover:shadow-md transition-all flex flex-col justify-between group">
                <div>
                  <picture>
                    <source srcSet={news.imgCard} type="image/webp" />
                    <img loading="lazy" src={news.img} className="w-full h-48 object-cover" alt={news.title} />
                  </picture>
                  <div className="p-6">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase text-stone-600">
                      <span className="text-ocean-700 bg-sand-100 px-2 py-0.5 rounded">{news.tag}</span>
                      <span>{news.date}</span>
                    </div>
                    <h2 className="text-base font-black text-ocean-900 mt-3 leading-snug group-hover:text-ocean-700 transition-colors">{news.title}</h2>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <span className="text-xs font-bold text-stone-600 group-hover:text-ocean-700 transition-colors">{t('news.readArticle')}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
        <div className="flex items-center justify-center space-x-6 mt-12 text-sm font-black text-ocean-700">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage <= 1}
            aria-label={t('news.previousPage')}
            className="bg-white border border-sand-200 w-10 h-10 rounded-full flex items-center justify-center shadow-sm hover:bg-sand-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft size={16} />
          </button>
          <span aria-live="polite">{t('news.pageOf').replace('{current}', currentPage).replace('{total}', totalPages)}</span>
          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage >= totalPages}
            aria-label={t('news.nextPage')}
            className="bg-white border border-sand-200 w-10 h-10 rounded-full flex items-center justify-center shadow-sm hover:bg-sand-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </section>

      <section className="bg-white border-t border-sand-200 py-16 text-center">
        <div className="max-w-xl mx-auto px-4">
          <div className="w-16 h-16 bg-sand-100 rounded-full flex items-center justify-center mx-auto mb-4 text-ocean-700">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></svg>
          </div>
          <h2 className="text-2xl font-black text-ocean-900 mb-2">{t('news.shareTitle')}</h2>
          <p className="text-stone-600 font-semibold text-xs leading-relaxed mb-6">{t('news.shareText')}</p>
          <a href="mailto:stories@childrenforlife.org" className="bg-ember-600 text-white font-extrabold px-8 py-3 rounded-full hover:bg-ember-700 uppercase text-xs tracking-wider shadow-sm transition-colors inline-block">{t('news.submitStory')}</a>
        </div>
      </section>
    </div>
  );
}
