import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import heroStudents from '../../assets/hero_students.jpg';
import PageSEO from '../../components/PageSEO';

export default function Accountability() {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Accountability" description="Our commitment to fiscal transparency, ethical management, and donor trust." path="/accountability" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${heroStudents})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-maize-400 hover:text-maize-500 font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> Back to Home
          </button>
          <span className="text-[13px] font-black text-maize-400 uppercase tracking-widest mb-3 block">Governance</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">Accountability</h1>
          <p className="text-base md:text-lg text-sand-100 font-bold max-w-2xl leading-relaxed">Our commitment to fiscal transparency, ethical management, and donor trust.</p>
        </div>
      </div>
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
