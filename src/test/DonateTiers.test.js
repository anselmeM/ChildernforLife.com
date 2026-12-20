import { describe, it, expect } from 'vitest';
import {
  donationTiers,
  fixedDonationTiers,
  donationTierById,
  quoteDonation,
  tzsToUsd,
  tzsToUsdCents,
  validateCustomTzs,
  TZS_PER_USD,
  MIN_DONATION_TZS,
  MAX_DONATION_TZS,
  MIN_DONATION_USD,
  MAX_DONATION_USD,
  MIN_AMOUNT_CENTS,
  MAX_AMOUNT_CENTS,
  VALIDATION_REASONS,
} from '../../shared/catalogues.js';

describe('DonationTier catalogue', () => {
  it('has four fixed tiers plus a custom tier', () => {
    expect(fixedDonationTiers).toHaveLength(4);
    expect(fixedDonationTiers.every((tier) => Number.isInteger(tier.valueTzs) && tier.valueTzs > 0)).toBe(true);
    const custom = donationTiers.find((tier) => tier.id === 'custom');
    expect(custom).toMatchObject({ customAmount: true, valueTzs: null, name: 'Custom Donation' });
    expect(fixedDonationTiers.some((tier) => tier.id === 'custom')).toBe(false);
    expect(donationTiers).toHaveLength(fixedDonationTiers.length + 1);
  });

  it('has unique ids that resolve through donationTierById', () => {
    const ids = donationTiers.map((tier) => tier.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const tier of donationTiers) {
      expect(donationTierById(tier.id)).toBe(tier);
    }
    expect(donationTierById('does-not-exist')).toBeUndefined();
  });

  it('keeps one canonical numeric TZS price and converts it to cents', () => {
    for (const tier of fixedDonationTiers) {
      expect(tzsToUsd(tier.valueTzs)).toBe(tier.valueTzs / TZS_PER_USD);
      expect(tzsToUsdCents(tier.valueTzs)).toBe(Math.round((tier.valueTzs / TZS_PER_USD) * 100));
    }
  });

  it('derives the amount bounds consistently', () => {
    expect(TZS_PER_USD).toBe(2500);
    expect(MIN_DONATION_TZS).toBe(MIN_DONATION_USD * TZS_PER_USD);
    expect(MAX_DONATION_TZS).toBe(MAX_DONATION_USD * TZS_PER_USD);
    expect(tzsToUsdCents(MIN_DONATION_TZS)).toBe(MIN_AMOUNT_CENTS);
    expect(tzsToUsdCents(MAX_DONATION_TZS)).toBe(MAX_AMOUNT_CENTS);
  });
});

describe('validateCustomTzs', () => {
  it('accepts the minimum, maximum and normal gifts with cents conversion', () => {
    expect(validateCustomTzs(String(MIN_DONATION_TZS))).toEqual({
      ok: true,
      tzs: MIN_DONATION_TZS,
      amountInCents: MIN_AMOUNT_CENTS,
    });
    expect(validateCustomTzs(String(MAX_DONATION_TZS))).toEqual({
      ok: true,
      tzs: MAX_DONATION_TZS,
      amountInCents: MAX_AMOUNT_CENTS,
    });
    expect(validateCustomTzs('150000')).toEqual({ ok: true, tzs: 150000, amountInCents: 6000 });
    expect(validateCustomTzs('  87500  ')).toEqual({ ok: true, tzs: 87500, amountInCents: 3500 });
  });

  it('returns a required reason for empty input', () => {
    for (const input of ['', '   ', null, undefined]) {
      expect(validateCustomTzs(input)).toEqual({ ok: false, reason: VALIDATION_REASONS.REQUIRED });
    }
  });

  it('rejects zero and negative amounts below the minimum', () => {
    expect(validateCustomTzs('0')).toEqual({ ok: false, reason: VALIDATION_REASONS.BELOW_MINIMUM });
    expect(validateCustomTzs('-5000')).toEqual({ ok: false, reason: VALIDATION_REASONS.BELOW_MINIMUM });
  });

  it('rejects fractional shillings', () => {
    expect(validateCustomTzs('1500.5')).toEqual({ ok: false, reason: VALIDATION_REASONS.NOT_INTEGER });
  });

  it('rejects non-numeric and overflowing input', () => {
    expect(validateCustomTzs('abc')).toEqual({ ok: false, reason: VALIDATION_REASONS.INVALID_AMOUNT });
    expect(validateCustomTzs('1e999')).toEqual({ ok: false, reason: VALIDATION_REASONS.INVALID_AMOUNT });
  });

  it('rejects amounts above the maximum single gift', () => {
    expect(validateCustomTzs('1e9')).toEqual({ ok: false, reason: VALIDATION_REASONS.ABOVE_MAXIMUM });
    expect(validateCustomTzs(String(MAX_DONATION_TZS + TZS_PER_USD))).toEqual({
      ok: false,
      reason: VALIDATION_REASONS.ABOVE_MAXIMUM,
    });
  });
});

describe('quoteDonation', () => {
  it('resolves fixed tiers at their catalogue value', () => {
    const quote = quoteDonation({ tierId: 'whole' });
    expect(quote).toMatchObject({
      ok: true,
      tier: donationTierById('whole'),
      tzs: 2500000,
      amountInCents: 100000,
    });
  });

  it('resolves and validates custom tiers', () => {
    expect(quoteDonation({ tierId: 'custom', customTzs: '150000' })).toMatchObject({
      ok: true,
      tier: donationTierById('custom'),
      tzs: 150000,
      amountInCents: 6000,
    });
    expect(quoteDonation({ tierId: 'custom', customTzs: '0' })).toEqual({
      ok: false,
      reason: VALIDATION_REASONS.BELOW_MINIMUM,
    });
    expect(quoteDonation({ tierId: 'custom' })).toEqual({
      ok: false,
      reason: VALIDATION_REASONS.REQUIRED,
    });
  });

  it('returns a stable reason for unknown tiers', () => {
    expect(quoteDonation({ tierId: 'does-not-exist' })).toEqual({
      ok: false,
      reason: VALIDATION_REASONS.UNKNOWN_TIER,
    });
  });
});
