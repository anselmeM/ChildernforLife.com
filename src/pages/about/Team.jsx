import volunteerTeam from '../../assets/volunteer_team.jpg';
import PageSEO from '../../components/PageSEO';
import PageHero from '../../components/ui/PageHero';
import Section from '../../components/ui/Section';
import SectionTitle from '../../components/ui/SectionTitle';
import Card from '../../components/ui/Card';
import Eyebrow from '../../components/ui/Eyebrow';
import { useI18n } from '../../i18n/useI18n';
import { leadershipStructure, executiveDirector, seniorManagement, officeStaff } from '../../data/team';

// Single page for both "Our Team" and "Our Leadership" — they previously
// rendered identical content under two routes. /about/leadership still
// resolves here (kept for old links) but only /about/team is advertised
// and listed in the sitemap.
export default function Team() {
  const { t } = useI18n();

  return (
    <div>
      <PageSEO title={t('seo.team.title')} description={t('seo.team.description')} path="/about/team" />

      <PageHero
        image={volunteerTeam}
        eyebrow={t('nav.about')}
        title={t('team.title')}
        lede={t('team.lede')}
        back={{ to: '/', label: t('common.backToHome') }}
      />

      <Section>
        <div className="space-y-20">
          <div className="space-y-8">
            <SectionTitle title={t('team.leadershipTitle')} />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {leadershipStructure.map((item) => (
                <Card key={item.roleKey} tone="sand" padding="tight">
                  <h3 className="mb-3 font-lora text-lg font-semibold text-ocean-900">
                    {t(item.roleKey)}
                  </h3>
                  <p className="text-body-sm font-medium leading-relaxed text-stone-600">
                    {t(item.descKey)}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <SectionTitle title={t('team.execHeading')} />
            <div className="flex flex-col gap-10 rounded-panel border border-sand-200 bg-sand-50 p-6 sm:p-8 md:p-12 lg:flex-row lg:items-start">
              <figure className="w-full max-w-[240px] shrink-0 self-center lg:self-start">
                <img
                  loading="lazy"
                  src={executiveDirector.photo}
                  alt={executiveDirector.name}
                  className="aspect-[4/5] w-full object-cover"
                />
              </figure>

              <div className="space-y-6">
                <div>
                  <h3 className="display text-2xl text-ocean-900">{executiveDirector.name}</h3>
                  <Eyebrow className="mt-2">{t(executiveDirector.titleKey)}</Eyebrow>
                  <p className="mt-2 text-meta font-medium text-stone-600">
                    {t(executiveDirector.yearsExpKey)}
                  </p>
                </div>

                <Card tone="none" padding="tight" className="border-sand-200 bg-white">
                  <h4 className="mb-2 text-meta font-semibold text-ocean-900">
                    {t('team.bioProfile')}
                  </h4>
                  <p className="text-body-sm font-medium leading-relaxed text-stone-600">
                    {t(executiveDirector.bioShortKey)}
                  </p>
                </Card>

                <p className="text-body-sm font-medium leading-relaxed text-stone-600">
                  {t(executiveDirector.bioLongKey)}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <SectionTitle title={t('team.staffTitle')} />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <Card>
                <h3 className="mb-4 font-lora text-lg font-semibold text-ocean-900">
                  {t('team.seniorManagement')}
                </h3>
                <ul className="space-y-2.5">
                  {seniorManagement.map((member) => (
                    <li key={member.roleKey} className="text-body-sm font-medium text-stone-600">
                      {t(member.roleKey)}
                    </li>
                  ))}
                </ul>
              </Card>

              <Card>
                <h3 className="mb-4 font-lora text-lg font-semibold text-ocean-900">
                  {t('team.officeStaff')}
                </h3>
                <ul className="space-y-2.5">
                  {officeStaff.map((member) => (
                    <li key={member.roleKey} className="text-body-sm font-medium text-stone-600">
                      {t(member.roleKey)}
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
