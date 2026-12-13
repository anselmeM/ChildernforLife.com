// Governance & team content for the "Our Team & Leadership" page.
// Display strings are translation keys (see src/i18n/translations.js);
// the director's name/photo and the card colours stay literal here.
import edPortrait from '../assets/ed_anselme_motcho.png';

export const leadershipStructure = [
  {
    roleKey: 'team.structure1Role',
    descKey: 'team.structure1Desc',
    color: 'border-sun-500 bg-sand-50',
  },
  {
    roleKey: 'team.structure2Role',
    descKey: 'team.structure2Desc',
    color: 'border-ocean-700 bg-sand-50',
  },
  {
    roleKey: 'team.structure3Role',
    descKey: 'team.structure3Desc',
    color: 'border-leaf-500 bg-sand-50',
  },
  {
    roleKey: 'team.structure4Role',
    descKey: 'team.structure4Desc',
    color: 'border-maize-400 bg-sand-50',
  },
];

export const executiveDirector = {
  initials: 'ACM',
  photo: edPortrait,
  yearsExpKey: 'team.execYearsExp',
  name: 'Anselme Cobna Motcho',
  titleKey: 'team.execRole',
  bioShortKey: 'team.execBioShort',
  bioLongKey: 'team.execBioLong',
};

// Staff structure as published on the old site (childrenforlife.com).
export const seniorManagement = [
  { roleKey: 'team.senior1' },
  { roleKey: 'team.senior2' },
  { roleKey: 'team.senior3' },
];

export const officeStaff = [
  { roleKey: 'team.office1' },
  { roleKey: 'team.office2' },
  { roleKey: 'team.office3' },
  { roleKey: 'team.office4' },
  { roleKey: 'team.office5' },
  { roleKey: 'team.office6' },
  { roleKey: 'team.office7' },
  { roleKey: 'team.office8' },
  { roleKey: 'team.office9' },
];
