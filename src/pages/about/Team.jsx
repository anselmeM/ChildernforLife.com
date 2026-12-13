import React from 'react';
import monthlyGiving from '../../assets/monthly_giving.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Section from '../../components/ui/Section';
import SectionTitle from '../../components/ui/SectionTitle';
import Card from '../../components/ui/Card';
import Eyebrow from '../../components/ui/Eyebrow';
import { leadershipStructure, executiveDirector, seniorManagement, officeStaff } from '../../data/team';

// Single page for both "Our Team" and "Our Leadership" — they previously
// rendered identical content under two routes. /about/leadership still
// resolves here (kept for old links) but only /about/team is advertised
// and listed in the sitemap.
export default function Team() {
  return (
    <div>
      <PageSEO title="Our Team & Leadership" description="Meet the dedicated team and leadership behind Children for Life." path="/about/team" />

      <PageHero
        image={monthlyGiving}
        eyebrow="About Us"
        title="Our Team & Leadership"
        lede="Governance and management structure ensuring accountability, transparency, and effective program delivery."
        back={{ to: '/', label: 'Back to Home' }}
      />

      <Section>
        <div className="space-y-20">
          <div className="space-y-8">
            <SectionTitle title="Our Leadership Structure" />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {leadershipStructure.map((item) => (
                <div
                  key={item.role}
                  className={`flex flex-col justify-between rounded-card border-2 p-6 shadow-sm transition-shadow hover:shadow-lift ${item.color}`}
                >
                  <h3 className="mb-3 text-[14.5px] font-extrabold uppercase tracking-wider text-ocean-900">{item.role}</h3>
                  <p className="text-xs font-bold leading-relaxed text-stone-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <SectionTitle title="Meet Our Executive Director" />
            <div className="flex flex-col items-center gap-10 rounded-feature border border-sand-200 bg-sand-50 p-8 md:p-12 lg:flex-row lg:items-start">
              <div className="relative h-40 w-40 flex-shrink-0">
                <div className="h-40 w-40 overflow-hidden rounded-full border-4 border-white bg-ocean-700 shadow-lg">
                  <img src={executiveDirector.photo} alt={executiveDirector.name} className="h-full w-full object-cover" />
                </div>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white bg-ocean-700 px-3 py-1 text-[9px] font-black uppercase tracking-widest text-maize-400">
                  {executiveDirector.yearsExp}
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="display text-2xl text-ocean-700">{executiveDirector.name}</h3>
                  <Eyebrow className="mt-1">{executiveDirector.title}</Eyebrow>
                </div>

                <Card tone="none" padding="tight" className="border-white/60 bg-white/65">
                  <h4 className="mb-2 text-[12px] font-black uppercase tracking-wider text-ocean-900">Bio Profile</h4>
                  <p className="text-xs font-bold leading-relaxed text-stone-600">{executiveDirector.bioShort}</p>
                </Card>

                <p className="text-xs font-bold leading-relaxed text-stone-600">{executiveDirector.bioLong}</p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <SectionTitle title="Our Staff" />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              <Card>
                <h3 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-ocean-700">Senior Management</h3>
                <ul className="space-y-2.5">
                  {seniorManagement.map((role) => (
                    <li key={role} className="flex items-start text-sm font-bold text-stone-600">
                      <span className="mr-2 text-ember-600" aria-hidden="true">
                        •
                      </span>
                      {role}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card>
                <h3 className="mb-4 text-xs font-extrabold uppercase tracking-wider text-ocean-700">Office Staff</h3>
                <ul className="space-y-2.5">
                  {officeStaff.map((role) => (
                    <li key={role} className="flex items-start text-sm font-bold text-stone-600">
                      <span className="mr-2 text-ember-600" aria-hidden="true">
                        •
                      </span>
                      {role}
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}
