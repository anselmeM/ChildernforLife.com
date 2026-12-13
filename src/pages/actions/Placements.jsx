import React from 'react';
import { useNavigate } from 'react-router-dom';
import heroStudents from '../../assets/hero_students.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';

export default function Placements() {
  const navigate = useNavigate();

  const placements = [
    { title: "Health Education Advisor", loc: "Dar es Salaam, Tanzania", dur: "12 Months", desc: "Work with local clinics to design and deliver youth hygiene and sanitation workshops, reinforcing WASH training." },
    { title: "Primary School Teacher Trainer", loc: "Addis Ababa, Ethiopia", dur: "24 Months", desc: "Collaborate with primary schools to introduce modern teaching methodologies, parent engagement strategies, and girls' mentorship." },
    { title: "Solar Systems Technical Advisor", loc: "Mbeya, Tanzania", dur: "18 Months", desc: "Assist local technical teams in deploying solar micro-grids for remote health clinics, supporting vaccine refrigeration systems." },
    { title: "Community Farming Coordinator", loc: "Morogoro, Tanzania", dur: "12 Months", desc: "Partner with women's agricultural collectives to introduce sustainable irrigation systems, crop rotation, and market access." }
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Placements" description="Explore volunteer and professional placement opportunities with Children for Life." path="/placements" />
      <PageHero
        image={heroStudents}
        eyebrow="Take Action"
        title="Current Placements"
        lede="Apply your skills where they are needed most"
        back={{ to: '/', label: 'Back to Home' }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">Children for Life places skilled professionals in communities around the world to support local health, education, and livelihood projects. Browse our current open placements below and begin your journey.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {placements.map((p, i) => (
              <div key={i} className="bg-sand-50 border border-sand-200 rounded-2xl p-8 hover:shadow-md transition-shadow flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-black text-ocean-900">{p.title}</h2>
                    <span className="bg-sand-100 text-ocean-700 text-[11px] font-black px-2.5 py-1 rounded uppercase tracking-wider">{p.dur}</span>
                  </div>
                  <p className="text-ocean-700 font-bold text-sm mb-4">{p.loc}</p>
                  <p className="text-stone-600 font-semibold text-sm leading-relaxed mb-6">{p.desc}</p>
                </div>
                <button onClick={() => navigate('/volunteer')} className="bg-ocean-500 hover:bg-ocean-700 text-white px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-wider w-max">Apply for Placement</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
