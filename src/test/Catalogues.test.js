import { describe, it, expect } from 'vitest';
import {
  campaigns,
  campaignBySlug,
  designations,
  designationById,
  positions,
  openings,
  positionById,
  expertiseAreas,
  expertiseById,
} from '../../shared/catalogues.js';
import { campaigns as clientCampaigns } from '../data/campaigns';

describe('Campaign catalogue', () => {
  it('has unique slugs that resolve through campaignBySlug', () => {
    expect(campaigns.length).toBeGreaterThan(0);
    const slugs = campaigns.map((campaign) => campaign.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const campaign of campaigns) {
      expect(campaignBySlug(campaign.slug)).toBe(campaign);
      expect(campaign.nameKey).toMatch(/^campaigns\./);
      expect(campaign.taglineKey).toMatch(/^campaigns\./);
    }
    expect(campaignBySlug('does-not-exist')).toBeUndefined();
  });

  it('keeps the client presentation join backed by the shared catalogue', () => {
    expect(clientCampaigns).toHaveLength(campaigns.length);
    for (const campaign of clientCampaigns) {
      expect(campaignBySlug(campaign.slug)).toMatchObject({
        slug: campaign.slug,
        nameKey: campaign.nameKey,
        taglineKey: campaign.taglineKey,
      });
      expect(campaign.img).toBeTruthy();
      expect(campaign.imgCard).toBeTruthy();
    }
  });
});

describe('Designation catalogue', () => {
  it('has unique ids that resolve through designationById', () => {
    const ids = designations.map((designation) => designation.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const designation of designations) {
      expect(designationById(designation.id)).toBe(designation);
      expect(designation.label).toBeTruthy();
    }
    expect(designationById('does-not-exist')).toBeUndefined();
    expect(designationById('Child Sponsorship')).toBeUndefined();
  });
});

describe('Position catalogue', () => {
  it('exposes stable ids and only real openings in openings', () => {
    expect(positions).toHaveLength(4);
    expect(openings).toHaveLength(3);
    expect(positions.some((position) => position.id === 'general-application')).toBe(true);
    expect(openings.some((position) => position.id === 'general-application')).toBe(false);
    const ids = positions.map((position) => position.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const position of positions) {
      expect(positionById(position.id)).toBe(position);
      expect(position.title).toBeTruthy();
      expect(position.titleKey).toBeTruthy();
    }
    expect(positionById('Senior Program Manager (WASH)')).toBeUndefined();
  });
});

describe('Expertise catalogue', () => {
  it('has unique ids that resolve through expertiseById', () => {
    expect(expertiseAreas).toHaveLength(5);
    const ids = expertiseAreas.map((area) => area.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const area of expertiseAreas) {
      expect(expertiseById(area.id)).toBe(area);
      expect(area.name).toBeTruthy();
      expect(area.labelKey).toMatch(/^volunteerForm\.expertise\d$/);
    }
    expect(expertiseById('Education & Literacy')).toBeUndefined();
  });
});
