import React from 'react';
import { useNavigate } from 'react-router-dom';
import heroStudents from '../../assets/hero_students.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';

export default function Accountability() {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Accountability" description="Our commitment to fiscal transparency, ethical management, and donor trust." path="/accountability" />
      <PageHero
        image={heroStudents}
        eyebrow="Governance"
        title="Accountability"
        lede="Our commitment to fiscal transparency, ethical management, and donor trust."
        back={{ to: '/', label: 'Back to Home' }}
      />
      <section className="py-12 sm:py-20 lg:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <p className="text-stone-600 text-lg font-medium leading-relaxed">Children for Life is committed to the highest standards of transparency and integrity. Here is how entrusted funds are used:</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { pct: '75%', label: 'Direct programme input for children and families' },
            { pct: '10%', label: 'Operating expenses (rent, office supplies)' },
            { pct: '15%', label: 'Staff salaries' },
          ].map((item) => (
            <div key={item.pct} className="bg-sand-50 border border-ocean-700/15 rounded-3xl p-6 text-center">
              <p className="text-3xl font-black text-ocean-700">{item.pct}</p>
              <p className="text-stone-600 font-bold text-xs leading-relaxed mt-2">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="bg-sand-50 border border-sand-200 p-8 rounded-3xl space-y-4">
          <h2 className="text-xl font-black text-ocean-900 mb-2">Accreditation & Standards</h2>
          <p className="text-stone-600 font-bold text-[14.5px] leading-relaxed">We are a fully accredited organization in accordance with international charity standards, guaranteeing strict governance, transparent fundraising, and direct oversight on all program activities.</p>
        </div>
        <div className="bg-sand-50 border border-sand-200 p-8 rounded-3xl space-y-4">
          <h2 className="text-xl font-black text-ocean-900 mb-2">Audit Report</h2>
          <p className="text-stone-600 font-bold text-[14.5px] leading-relaxed">The audit report is made available to all contributors within 3 months of its published date and subsequently uploaded on this site.</p>
        </div>
        <div className="space-y-6">
          <h2 className="text-2xl font-black text-ocean-900">Financial Reports</h2>
          <p className="text-stone-600 font-bold text-[14.5px] leading-relaxed">View or download our audited financial statements and annual statements below:</p>
          <div className="divide-y divide-sand-200">
            {[
              "Audited Financial Statement — 2025 (PDF)",
              "Annual Statement of Revenue and Expenditure — 2025 (PDF)",
              "Donor Privacy Code & Ethical Fundraising Policy (PDF)"
            ].map((doc, idx) => (
              <div key={idx} className="py-4 flex flex-wrap justify-between items-center gap-2 first:pt-0 last:pb-0">
                <span className="font-bold text-ocean-900">{doc}</span>
                <button onClick={() => navigate('/contact')} className="bg-ocean-500 hover:bg-ocean-700 text-white px-4 py-2 rounded-full text-xs font-black uppercase tracking-wider">Request Copy</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
