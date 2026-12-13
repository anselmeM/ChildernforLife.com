import React, { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import sallyStory from '../../assets/sally_story.jpg';
import PageSEO from '../../components/PageSEO';
import CareerApplyForm from '../../components/CareerApplyForm';
import { OPENINGS, POSITION_OPTIONS } from '../../data/openings';

export default function Careers() {
  const navigate = useNavigate();
  const [position, setPosition] = useState(POSITION_OPTIONS[POSITION_OPTIONS.length - 1]);
  const formRef = useRef(null);

  const applyFor = (title) => {
    setPosition(title);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Careers" description="Join our team and make a difference in children's lives across Africa." path="/about/careers" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${sallyStory})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-maize-400 hover:text-maize-500 font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> Back to Home
          </button>
          <span className="text-[13px] font-black text-maize-400 uppercase tracking-widest mb-3 block">About Us</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">Careers</h1>
          <p className="text-base md:text-lg text-sand-100 font-bold max-w-2xl leading-relaxed">Build your career while building better futures</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">Looking for a career with purpose? Join our global team of project managers, logisticians, educators, and engineers working together to support children and families.</p>
          <div className="bg-sand-50 border border-sand-200 rounded-3xl p-8 space-y-6">
            <h2 className="text-xl font-black text-ocean-900 mb-2">Current Open Staff Positions</h2>
            <div className="divide-y divide-sand-200">
              {OPENINGS.map((job) => (
                <div key={job.title} className="py-4 flex flex-wrap justify-between items-center gap-2 first:pt-0 last:pb-0">
                  <div>
                    <h3 className="font-lora font-bold text-ocean-900 text-base">{job.title}</h3>
                    <p className="text-stone-600 font-semibold text-xs mt-1">{job.loc} • {job.type}</p>
                  </div>
                  <button
                    onClick={() => applyFor(job.title)}
                    className="bg-ocean-500 hover:bg-ocean-700 text-white px-5 py-2 rounded-full text-xs font-black uppercase tracking-wider transition-colors"
                  >
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div ref={formRef} className="scroll-mt-24 max-w-2xl mx-auto">
            {/* key remounts the form so the position select reflects the job chosen above */}
            <CareerApplyForm key={position} initialPosition={position} />
          </div>
        </div>
      </section>
    </div>
  );
}
