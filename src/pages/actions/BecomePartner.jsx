import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import monthlyGiving from '../../assets/monthly_giving.jpg';
import PageSEO from '../../components/PageSEO';

export default function BecomePartner() {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Become a Partner" description="Partner with Children for Life to deliver specialized community programs." path="/partner" />
      <div className="relative h-[260px] sm:h-[320px] lg:h-[380px] bg-cover bg-center bg-local md:bg-fixed flex items-center" style={{ backgroundImage: `url(${monthlyGiving})` }}>
        <div className="absolute inset-0 bg-black/60 z-0"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <button onClick={() => navigate('/')} className="inline-flex items-center text-maize-400 hover:text-maize-500 font-black text-xs uppercase tracking-widest mb-6 transition-colors">
            <ChevronLeft size={16} className="mr-1 stroke-[3]" /> Back to Home
          </button>
          <span className="text-[13px] font-black text-maize-400 uppercase tracking-widest mb-3 block">Partnership</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight mb-3 drop-shadow-md">Become A Partner</h1>
          <p className="text-base md:text-lg text-sand-100 font-bold max-w-2xl leading-relaxed">Align your organization with sustainable change</p>
        </div>
      </div>
      <section className="py-12 sm:py-20 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <p className="text-stone-600 text-lg font-medium leading-relaxed text-center max-w-2xl mx-auto">Children for Life partners with corporations, foundations, and community alliances to deliver large-scale education, energy, and WASH projects.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl font-black text-ocean-900">Why Partner With Us?</h2>
              <ul className="space-y-4 text-stone-600 font-bold text-[14.5px] leading-relaxed">
                <li className="flex items-start"><span className="text-ocean-700 mr-2">✔</span><span>Measurable global ESG and community development impacts.</span></li>
                <li className="flex items-start"><span className="text-ocean-700 mr-2">✔</span><span>Transparent tracking and accountability of all program expenditures.</span></li>
                <li className="flex items-start"><span className="text-ocean-700 mr-2">✔</span><span>Direct alignment with United Nations Sustainable Development Goals.</span></li>
              </ul>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); alert("Partnership Inquiry Received!"); navigate('/'); }} className="space-y-4 bg-sand-50 border border-sand-200 p-8 rounded-3xl">
              <div>
                <label htmlFor="partner-company" className="block text-xs font-bold text-stone-600 uppercase mb-1">Company / Organization</label>
                <input id="partner-company" required type="text" className="w-full border border-sand-200 rounded-lg px-4 py-2 font-semibold focus:outline-none focus:border-ocean-700" />
              </div>
              <div>
                <label htmlFor="partner-contact" className="block text-xs font-bold text-stone-600 uppercase mb-1">Contact Name</label>
                <input id="partner-contact" required type="text" className="w-full border border-sand-200 rounded-lg px-4 py-2 font-semibold focus:outline-none focus:border-ocean-700" />
              </div>
              <div>
                <label htmlFor="partner-email" className="block text-xs font-bold text-stone-600 uppercase mb-1">Contact Email</label>
                <input id="partner-email" required type="email" className="w-full border border-sand-200 rounded-lg px-4 py-2 font-semibold focus:outline-none focus:border-ocean-700" />
              </div>
              <button type="submit" className="w-full bg-ocean-500 text-white font-extrabold py-3.5 rounded-xl hover:bg-ocean-700 uppercase text-xs tracking-wider transition-colors shadow-sm mt-4">Inquire About Partnership</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
