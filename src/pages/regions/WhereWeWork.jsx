import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import heroStudents from '../../assets/hero_students.jpg';
import PageSEO from '../../components/PageSEO';

export default function WhereWeWork() {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Where We Work" description="Explore the countries and communities where Children for Life operates." path="/regions/where" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${heroStudents})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-maize-400 hover:text-maize-500 font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> Back to Home
          </button>
          <span className="text-[13px] font-black text-maize-400 uppercase tracking-widest mb-3 block">Regions We Serve</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">Where We Work</h1>
          <p className="text-base md:text-lg text-sand-100 font-bold max-w-2xl leading-relaxed">Strengthening education, hygiene, and livelihoods worldwide</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">Children for Life works in partnership with communities across Africa. We collaborate with local governments, NGOs, and community-based organizations to design and implement programs that address the unique needs of each region.</p>
          <p className="text-stone-600 text-lg font-medium leading-relaxed">Our work spans East Africa (Tanzania, Ethiopia), West Africa (Benin, Nigeria, Cameroon), and Central Africa (Democratic Republic of the Congo). In each country, we focus on locally-led solutions in education, health, clean energy, WASH, and sustainable livelihoods.</p>
          <div className="bg-sand-50 border border-sand-200 rounded-3xl p-8 space-y-6">
            <h2 className="text-xl font-black text-ocean-900">Our Presence Across Africa</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl p-6 border border-sand-100 shadow-sm">
                <h3 className="font-lora font-black text-ocean-700 text-base mb-2">East Africa</h3>
                <p className="text-stone-600 font-bold text-xs leading-relaxed">Tanzania • Ethiopia</p>
                <p className="text-stone-600 font-semibold text-xs mt-2">Focus: Girls' education, solar microgrids, WASH infrastructure, agricultural resilience.</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-sand-100 shadow-sm">
                <h3 className="font-lora font-black text-ocean-700 text-base mb-2">West Africa</h3>
                <p className="text-stone-600 font-bold text-xs leading-relaxed">Benin • Nigeria • Cameroon</p>
                <p className="text-stone-600 font-semibold text-xs mt-2">Focus: Digital vocational training, gender-responsive pedagogy, women's cooperatives.</p>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-sand-100 shadow-sm">
                <h3 className="font-lora font-black text-ocean-700 text-base mb-2">Central Africa</h3>
                <p className="text-stone-600 font-bold text-xs leading-relaxed">Democratic Republic of the Congo</p>
                <p className="text-stone-600 font-semibold text-xs mt-2">Focus: Emergency WASH, solar-powered maternity clinics, community water committees.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
