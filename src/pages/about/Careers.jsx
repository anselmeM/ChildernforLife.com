import React, { useRef, useState } from 'react';
import sallyStory from '../../assets/sally_story.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import CareerApplyForm from '../../components/CareerApplyForm';
import { OPENINGS, POSITION_OPTIONS } from '../../data/openings';

export default function Careers() {
  const [position, setPosition] = useState(POSITION_OPTIONS[POSITION_OPTIONS.length - 1]);
  const formRef = useRef(null);

  const applyFor = (title) => {
    setPosition(title);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Careers" description="Join our team and make a difference in children's lives across Africa." path="/about/careers" />
      <PageHero
        image={sallyStory}
        eyebrow="About Us"
        title="Careers"
        lede="Build your career while building better futures"
        back={{ to: '/', label: 'Back to Home' }}
      />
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
