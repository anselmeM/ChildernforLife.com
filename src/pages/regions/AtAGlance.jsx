import React from 'react';
import heroStudents from '../../assets/hero_students.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';

export default function AtAGlance() {
  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="At a Glance" description="An overview of Children for Life's impact across Africa." path="/regions/glance" />
      <PageHero
        image={heroStudents}
        eyebrow="Regions We Serve"
        title="Our Work At A Glance"
        lede="Strengthening education, hygiene, and livelihoods worldwide"
        back={{ to: '/', label: 'Back to Home' }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">Children for Life is active across Africa, placing skilled volunteers, building infrastructure, and transferring technical expertise.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { region: "East Africa", countries: "Tanzania, Ethiopia", desc: "Promoting girls' secondary education scholarships, school solar microgrids, eco-friendly sanitation, and dry-season rainwater harvesting." },
              { region: "West Africa", countries: "Benin, Nigeria, Cameroon", desc: "Supporting digital vocational workshops, microgrid installer training, gender inclusion pedagogy, and women-led Cassava milling." },
              { region: "Central Africa", countries: "Democratic Republic of the Congo", desc: "Providing emergency clean water filtration grids and solar power generators for remote maternity clinics." }
            ].map((r, i) => (
              <div key={i} className="bg-sand-50 border border-sand-200 rounded-2xl p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-black text-ocean-900 mb-2">{r.region}</h2>
                  <p className="text-ocean-700 font-bold text-xs mb-4">{r.countries}</p>
                  <p className="text-stone-600 font-bold text-xs leading-relaxed">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
