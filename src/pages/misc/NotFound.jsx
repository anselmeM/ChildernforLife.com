import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Search } from 'lucide-react';
import PageSEO from '../../components/PageSEO';
import { useI18n } from '../../i18n/useI18n';

export default function NotFound() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-sand-50 px-4">
      <PageSEO title={t('seo.notFound.title')} description={t('seo.notFound.description')} />
      <div className="max-w-lg w-full text-center space-y-6">
        <div className="w-20 h-20 bg-ocean-700/10 rounded-full flex items-center justify-center mx-auto">
          <Search size={32} className="text-ocean-700" />
        </div>
        <h1 className="text-5xl font-black text-ocean-900">404</h1>
        <h2 className="text-xl font-bold text-stone-600">{t('notFound.heading')}</h2>
        <p className="text-stone-600 font-semibold leading-relaxed">
          {t('notFound.message')}
        </p>
        <button
          onClick={() => navigate('/')}
          className="inline-flex items-center bg-ocean-700 text-white px-8 py-3 rounded-full font-bold hover:bg-ocean-800 text-xs uppercase tracking-widest transition-colors"
        >
          <ChevronLeft size={16} className="mr-1.5 stroke-[3]" /> {t('common.backToHome')}
        </button>
      </div>
    </div>
  );
}
