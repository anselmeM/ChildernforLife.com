import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import heroStudents from '../../assets/hero_students.jpg';
import PageSEO from '../../components/PageSEO';
import { useI18n } from '../../i18n/useI18n';

export default function Volunteering() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Volunteering Programs" description="Our volunteering programs that connect skilled professionals with communities in need." path="/programs/volunteering" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${heroStudents})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-[#ffc72c] hover:text-[#eebb22] font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> {t('common.backToHome')}
          </button>
          <span className="text-[13px] font-black text-[#ffc72c] uppercase tracking-widest mb-3 block">{t('nav.whatWeDo')}</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">{t('programs.volunteering.title')}</h1>
          <p className="text-base md:text-lg text-gray-200 font-bold max-w-2xl leading-relaxed">{t('programs.volunteering.subtitle')}</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-gray-600 text-lg font-medium leading-relaxed">{t('programs.volunteering.intro')}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: t('programs.volunteering.card1Title'), desc: t('programs.volunteering.card1Desc') },
              { title: t('programs.volunteering.card2Title'), desc: t('programs.volunteering.card2Desc') },
              { title: t('programs.volunteering.card3Title'), desc: t('programs.volunteering.card3Desc') }
            ].map((item, i) => (
              <div key={i} className="bg-gray-50 border border-gray-200 rounded-2xl p-8 shadow-sm">
                <h2 className="text-lg font-black text-gray-900 mb-3">{item.title}</h2>
                <p className="text-gray-500 font-bold text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="pt-6 text-center">
            <button onClick={() => navigate('/placements')} className="bg-[#f37021] hover:bg-[#da621a] text-white px-8 py-3.5 rounded-full text-xs font-black uppercase tracking-wider shadow-md">{t('programs.volunteering.placementsCta')}</button>
          </div>
        </div>
      </section>
    </div>
  );
}
