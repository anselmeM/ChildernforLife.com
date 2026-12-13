// Job openings shown on the Careers page and used by the application form.
// `title` is the canonical (English) value the form's select matches against;
// `titleKey`/`typeKey` are the localised display strings on the Careers page.
export const OPENINGS = [
  { title: 'Senior Program Manager (WASH)', titleKey: 'careers.job1Title', typeKey: 'careers.job1Type', loc: 'Dar es Salaam, Tanzania' },
  { title: 'Monitoring & Evaluation (M&E) Specialist', titleKey: 'careers.job2Title', typeKey: 'careers.job2Type', loc: 'Addis Ababa, Ethiopia' },
  { title: 'Communications & Media Relations Officer', titleKey: 'careers.job3Title', typeKey: 'careers.job3Type', loc: 'Remote' },
];

// Position dropdown options for the application form (openings + general).
export const POSITION_OPTIONS = [...OPENINGS.map((job) => job.title), 'General application'];
