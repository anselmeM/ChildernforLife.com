import React from 'react';
import cleanEnergy from '../../assets/clean_energy.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';

export default function Board() {
  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Board of Directors" description="Our board of directors guiding Children for Life's strategic vision." path="/about/board" />
      <PageHero
        image={cleanEnergy}
        eyebrow="About Us"
        title="Our Board"
        lede="Governance, oversight, and strategic guidance"
        back={{ to: '/', label: 'Back to Home' }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed">Our Board of Trustees provides governance, oversight, and strategic guidance to ensure that Children for Life remains dedicated to its mission, operates ethically, and maintains the highest standards of accountability.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Hon. Arthur Pendelton", role: "Board Chair", desc: "Former diplomat with extensive experience in international cooperation policies." },
              { name: "Elena Rostova", role: "Treasurer", desc: "Financial consultant specializing in global charity audits and risk management." },
              { name: "Samuel Wambua", role: "Director", desc: "Community leader and agricultural specialist advocate based in Tanzania." },
              { name: "Claire Dupont", role: "Director", desc: "Human rights lawyer specializing in children's education rights and social inclusion." }
            ].map((b, i) => (
              <div key={i} className="bg-sand-50 border border-sand-200 rounded-2xl p-8 shadow-sm">
                <h2 className="font-lora font-black text-ocean-900 text-lg mb-1">{b.name}</h2>
                <p className="text-ocean-700 font-bold text-xs uppercase mb-3">{b.role}</p>
                <p className="text-stone-600 font-semibold text-xs leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
