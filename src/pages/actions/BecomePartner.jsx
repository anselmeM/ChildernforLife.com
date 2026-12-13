import React from 'react';
import { useNavigate } from 'react-router-dom';
import monthlyGiving from '../../assets/monthly_giving.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';

export default function BecomePartner() {
  const navigate = useNavigate();

  return (
    <div className="bg-white min-h-screen">
      <PageSEO title="Become a Partner" description="Partner with Children for Life to deliver specialized community programs." path="/partner" />
      <PageHero
        image={monthlyGiving}
        eyebrow="Partnership"
        title="Become A Partner"
        lede="Align your organization with sustainable change"
        back={{ to: '/', label: 'Back to Home' }}
      />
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
