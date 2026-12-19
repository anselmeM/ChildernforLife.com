import React, { useState } from 'react';
import { Heart, X, Lock, FileText, CheckCircle2 } from 'lucide-react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import PageSEO from '../components/PageSEO';
import MatchingGiftForm from '../components/MatchingGiftForm';
import GiftAidForm from '../components/GiftAidForm';
import CryptoGiving from '../components/CryptoGiving';
import PageHero from '../components/ui/PageHero';
import Button from '../components/ui/Button';
import { useI18n } from '../i18n/useI18n';
import communityGifts from '../assets/community_gifts.jpg';
import childBackpack from '../assets/child_backpack.jpg';
import familyHug from '../assets/family_hug.jpg';
import suppliesArrival from '../assets/supplies_arrival.jpg';
import { campaignBySlug } from '../data/campaigns';
import {
  donationTiers,
  donationTierById,
  tzsToUsdCents,
  validateCustomTzs,
  TZS_PER_USD,
  MIN_DONATION_TZS,
  MAX_DONATION_TZS,
} from '../data/donationTiers';

const CUSTOM_AMOUNT_ID = 'custom-tzs-amount';
const CUSTOM_AMOUNT_ERROR_ID = 'custom-tzs-amount-error';

// Translation keys for the sponsorship designations the checkout API accepts.
const SPONSORSHIP_LABEL_KEYS = {
  'child-sponsorship': 'checkout.childSponsorship',
  'class-sponsorship': 'checkout.classSponsorship',
};

const Donate = () => {
  const { t } = useI18n();
  const location = useLocation();
  const { tribute, amountUsd, designation } = location.state || {};
  const [selectedTier, setSelectedTier] = useState('core');
  const [customAmount, setCustomAmount] = useState(() =>
    typeof amountUsd === 'number' && amountUsd > 0 ? String(Math.round(amountUsd * TZS_PER_USD)) : '',
  );
  const [frequency, setFrequency] = useState(() => (location.state?.frequency || 'monthly'));
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const wasCancelled = searchParams.get('cancelled') === 'true';
  const campaignSlug = searchParams.get('campaign');
  const campaign = campaignBySlug(campaignSlug);

  // An empty field means "no custom amount" — use the selected tier. Any typed
  // value (including "0") must pass validation before it can be charged.
  const hasCustomAmount = customAmount.trim() !== '';
  const customCheck = hasCustomAmount ? validateCustomTzs(customAmount) : null;
  const customError = customCheck && !customCheck.valid ? customCheck.error : '';
  const isTierSelected = (tierId) => selectedTier === tierId && !hasCustomAmount;

  const selectedTierObj = donationTierById(selectedTier);
  const displayAmountText = hasCustomAmount
    ? (customCheck.valid ? `TZS ${customCheck.tzs.toLocaleString()}` : 'TZS —')
    : (selectedTierObj ? `${selectedTierObj.tzs} (${selectedTierObj.usd})` : 'TZS 0');
  const submitDisabled = isProcessing || (hasCustomAmount && !customCheck.valid);

  const handleDonation = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (hasCustomAmount && !customCheck.valid) {
      document.getElementById(CUSTOM_AMOUNT_ID)?.focus();
      return;
    }

    const amountInCents = hasCustomAmount
      ? customCheck.amountInCents
      : tzsToUsdCents(selectedTierObj?.value ?? 0);
    const tierName = hasCustomAmount ? 'Custom Donation' : (selectedTierObj?.name ?? 'Donation');
    const tierDesc = hasCustomAmount ? 'Custom amount donation' : (selectedTierObj?.focus ?? '');

    setIsProcessing(true);

    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: amountInCents,
          currency: 'usd',
          frequency,
          campaign: campaign ? campaign.slug : '',
          tribute,
          designation: designation || '',
          tierName,
          tierDesc,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (data.url) {
        window.location.href = data.url;
      } else {
        setErrorMessage(data.error || t('checkout.genericError'));
      }
    } catch {
      setErrorMessage(t('checkout.connectError'));
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-sand-50">
      <PageSEO title={t('seo.donate.title')} description={t('seo.donate.description')} path="/donate" />

      <PageHero
        image={communityGifts}
        overlayClassName="bg-ocean-900/75"
        eyebrow={t('donate.supportHome')}
        title={t('donate.title')}
        lede={t('donate.heroLede')}
        height="compact"
      >
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-[12px] font-semibold text-sand-100">
          <li className="inline-flex items-center gap-1.5">
            <Lock className="w-4 h-4 text-maize-400" aria-hidden="true" />
            {t('donate.secureCheckout')}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-maize-400" aria-hidden="true" />
            {t('donate.trustReceipt')}
          </li>
          <li className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-maize-400" aria-hidden="true" />
            {t('home.trustUpdates')}
          </li>
        </ul>
      </PageHero>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10 sm:space-y-12">

        {(wasCancelled || (tribute && tribute.honoree) || designation || errorMessage || campaign) && (
        <div className="space-y-4">
        {wasCancelled && (
          <div className="bg-warning-50 border border-warning-200 rounded-2xl p-6 text-center">
            <p className="text-warning-800 font-bold">{t('checkout.cancelled')}</p>
          </div>
        )}

        {tribute && tribute.honoree && (
          <div className="bg-white border border-sun-500/30 rounded-2xl p-5 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 bg-sun-500/15 text-ember-600 rounded-full flex items-center justify-center shrink-0">
                <Heart className="w-4 h-4 fill-sun-500" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-ember-600 uppercase tracking-widest">{t('checkout.tributeGift')}</p>
                <p className="font-bold text-ocean-900 text-sm">{t('checkout.inHonorOf')} {tribute.honoree}</p>
                {tribute.recipientName && <p className="text-stone-600 font-medium text-xs mt-0.5">{t('checkout.notificationCardTo')} {tribute.recipientName}</p>}
              </div>
            </div>
          </div>
        )}

        {designation && (
          <div className="bg-white border border-ocean-700/20 rounded-2xl p-5 flex items-start gap-3">
            <span className="w-9 h-9 bg-ocean-700/10 text-ocean-700 rounded-full flex items-center justify-center shrink-0">
              <Heart className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <p className="text-[11px] font-bold text-ocean-700 uppercase tracking-widest">{t('checkout.directAssistance')}</p>
              <p className="font-bold text-ocean-900 text-sm">{SPONSORSHIP_LABEL_KEYS[designation] ? t(SPONSORSHIP_LABEL_KEYS[designation]) : designation}</p>
            </div>
          </div>
        )}

        {errorMessage && (
          <div className="bg-danger-50 border border-danger-200 rounded-2xl p-6 text-center">
            <p role="alert" className="text-danger-800 font-bold">{errorMessage}</p>
          </div>
        )}

        {campaign && (
          <div className="bg-white border border-ocean-700/20 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 bg-sun-500/15 text-ember-600 rounded-full flex items-center justify-center shrink-0">
                <Heart className="w-4 h-4 fill-sun-500" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-ocean-700 uppercase tracking-widest">{t('checkout.supportingCampaign')}</p>
                <p className="font-bold text-ocean-900 text-sm">
                  {t(campaign.nameKey)}
                  {campaign.goal - campaign.raised > 0 ? (
                    <span className="font-medium text-stone-600"> — ${(campaign.goal - campaign.raised).toLocaleString()} {t('checkout.toGo')}</span>
                  ) : (
                    <span className="font-semibold text-success-700"> — {t('checkout.goalReached')}</span>
                  )}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSearchParams({}, { replace: true })}
              className="inline-flex items-center gap-1 text-[11px] font-bold text-stone-600 uppercase tracking-wider hover:text-stone-900 shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" /> {t('checkout.remove')}
            </button>
          </div>
        )}
        </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

          {/* Left: programme intro + impact tiers */}
          <div className="lg:col-span-7 space-y-8">

            <section className="bg-white rounded-feature p-6 sm:p-8 border border-sand-200 shadow-sm space-y-4">
              <h2 className="display text-2xl sm:text-3xl text-ocean-900">
                {t('donate.howItWorks')}
              </h2>
              <p className="text-stone-600 font-medium text-base leading-relaxed max-w-3xl">
                “Listening First, Acting Next” is CFL’s donation programme that supports children’s homes (orphanages and safe shelters) with what they need most based on their own priorities. We work with each home to agree on a practical support plan and then fund (or procure) essentials that keep children safe, healthy, learning, and thriving.
              </p>
              <p className="text-stone-600 font-medium text-[13px] leading-relaxed max-w-3xl">
                You can support a home through one-off giving or monthly sponsorship. Monthly giving creates stability and allows homes to plan; one-off gifts help respond to urgent gaps (food stock-outs, repairs, back-to-school needs). Final allocations depend on each home's priorities (nutrition, health, education, protection).
              </p>
            </section>

            <section aria-labelledby="tier-heading" className="space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                <h2 id="tier-heading" className="display text-2xl sm:text-3xl text-ocean-900">
                  {t('donate.choosePath')}
                </h2>
                <span className="text-[11px] font-bold text-stone-600 uppercase tracking-widest">{t('donate.selectTier')}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {donationTiers.map(tier => (
                  <button
                    type="button"
                    key={tier.id}
                    onClick={() => {
                      setSelectedTier(tier.id);
                      setCustomAmount('');
                    }}
                    aria-pressed={isTierSelected(tier.id)}
                    className={`text-left bg-white border rounded-feature p-5 sm:p-6 shadow-sm hover:shadow-md transition-all cursor-pointer relative flex flex-col justify-between gap-4 ${
                      isTierSelected(tier.id)
                        ? 'border-2 border-ember-600 ring-4 ring-ember-600/10 bg-sun-500/5'
                        : 'border-sand-200 hover:border-ocean-700'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-lora font-bold text-ocean-900 text-base">{tier.name}</h3>
                        {isTierSelected(tier.id) && (
                          <span aria-hidden="true" className="w-5 h-5 rounded-full bg-ember-600 flex items-center justify-center text-white text-[11px] font-bold shrink-0">✓</span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-baseline gap-x-1.5">
                        <span className="text-ocean-700 font-black text-lg">{tier.tzs}</span>
                        <span className="text-stone-600 font-semibold text-[11px]">({tier.usd})</span>
                      </div>
                      <p className="text-ember-600 font-bold text-[11px] uppercase tracking-wider">{tier.focus}</p>
                    </div>
                    <p className="text-stone-600 font-medium text-[12.5px] leading-relaxed border-t border-sand-100 pt-3">
                      {tier.desc}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            {/* What your support funds description */}
            <div className="bg-white border border-sand-200 rounded-feature p-6 sm:p-8 space-y-3 shadow-sm">
              <h3 className="font-lora text-sm uppercase font-bold text-ocean-700 tracking-wider">What your support funds:</h3>
              <p className="text-stone-600 font-medium text-[13px] leading-relaxed">
                Final allocations depend on each home’s priorities. Donations typically support: nutrition, health & wellbeing, education, protection & dignity (including menstrual health), and home readiness (small repairs, lighting, locks, water access). Costs vary by home size and location. CFL confirms needs through a short assessment and agrees on a budget with the home’s leadership before support is delivered.
              </p>
            </div>
          </div>

          {/* Right: donation form + transparency */}
          <div className="lg:col-span-5 space-y-6">

            <form onSubmit={handleDonation} className="bg-white border border-sand-200 rounded-feature p-6 sm:p-8 shadow-lift space-y-6">
              <h2 className="display text-2xl text-ocean-900">{t('donate.donationDetails')}</h2>

              {/* Frequency selector */}
              <fieldset className="space-y-2">
                <legend className="block text-[11px] font-bold text-stone-600 uppercase tracking-widest mb-1">{t('donate.sponsorshipType')}</legend>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={frequency === 'monthly'}
                    onClick={() => setFrequency('monthly')}
                    className={`py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                      frequency === 'monthly'
                        ? 'bg-ocean-700 text-white shadow-sm'
                        : 'bg-sand-50 text-stone-600 hover:bg-sand-100'
                    }`}
                  >
                    {t('donate.monthly')}
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={frequency === 'one-off'}
                    onClick={() => setFrequency('one-off')}
                    className={`py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
                      frequency === 'one-off'
                        ? 'bg-ocean-700 text-white shadow-sm'
                        : 'bg-sand-50 text-stone-600 hover:bg-sand-100'
                    }`}
                  >
                    {t('donate.oneOff')}
                  </button>
                </div>
              </fieldset>

              {/* Selected tier / custom amount display */}
              <div className="space-y-3.5 bg-sand-50 rounded-card p-4 border border-sand-200">
                <div className="flex justify-between items-center gap-3 text-xs font-bold">
                  <span className="text-stone-600">{t('donate.totalGift')}</span>
                  <span className="text-ocean-700 font-black text-sm text-right">{displayAmountText}</span>
                </div>

                {/* Custom Amount input */}
                <div>
                  <label htmlFor={CUSTOM_AMOUNT_ID} className="block text-[11px] font-bold text-stone-600 uppercase tracking-widest mb-1.5">{t('donate.customTzs')}</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-stone-600 font-bold text-xs" aria-hidden="true">TZS</span>
                    <input
                      id={CUSTOM_AMOUNT_ID}
                      type="number"
                      inputMode="numeric"
                      min={MIN_DONATION_TZS}
                      max={MAX_DONATION_TZS}
                      step={1}
                      placeholder="e.g. 150000"
                      value={customAmount}
                      onChange={(e) => setCustomAmount(e.target.value)}
                      aria-invalid={customError ? true : undefined}
                      aria-describedby={customError ? CUSTOM_AMOUNT_ERROR_ID : undefined}
                      className={`w-full border rounded-xl pl-11 pr-2 py-3 text-sm font-semibold focus:outline-none ${
                        customError ? 'border-danger-300 focus:border-danger-500' : 'border-sand-200 focus:border-ocean-700'
                      }`}
                    />
                  </div>
                  {customError && (
                    <p id={CUSTOM_AMOUNT_ERROR_ID} role="alert" className="mt-1.5 text-[12px] font-semibold text-danger-600">
                      {customError}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitDisabled}
                  className="w-full"
                >
                  {isProcessing
                    ? t('donate.processing')
                    : customError
                      ? 'Enter a valid TZS amount'
                      : `${t('donate.confirmGift')} ${displayAmountText}`}
                </Button>
                <p className="flex items-center justify-center gap-1.5 text-[12px] font-semibold text-stone-600">
                  <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                  {t('donate.secureCheckout')}
                </p>
              </div>
            </form>

            {/* Transparency & updates widget */}
            <div className="bg-white border border-sand-200 rounded-feature p-6 shadow-sm space-y-4">
              <h3 className="font-lora text-sm uppercase font-bold text-ocean-700 tracking-wider border-b border-sand-100 pb-2">Transparency & Updates</h3>
              <p className="text-stone-600 font-medium text-[12.5px] leading-relaxed">
                Every sponsor receives complete transparency regarding their donation's impact:
              </p>
              <ul className="space-y-2.5 text-[12.5px] font-medium text-stone-600">
                <li className="flex items-start">
                  <span className="text-ember-600 mr-2" aria-hidden="true">•</span>
                  <span><strong className="font-bold text-ocean-900">Support Summary:</strong> Details what was paid for, when, and why.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-ember-600 mr-2" aria-hidden="true">•</span>
                  <span><strong className="font-bold text-ocean-900">Consent-Based Photos:</strong> Where safeguarding is fully respected.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-ember-600 mr-2" aria-hidden="true">•</span>
                  <span><strong className="font-bold text-ocean-900">Quarterly Impact Updates:</strong> Review progress against the home's plan.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Other ways you can support */}
        <section aria-labelledby="other-ways-heading" className="space-y-5">
          <h2 id="other-ways-heading" className="display text-2xl sm:text-3xl text-ocean-900 px-1">Other Ways You Can Support</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <MatchingGiftForm />
            <GiftAidForm />
            <CryptoGiving />
            <div className="bg-white border border-sand-200 rounded-feature p-6 md:p-8 shadow-sm space-y-4">
              <h3 className="text-[13px] uppercase font-bold text-ocean-700 tracking-wider">More ways to help</h3>
              <div className="space-y-4 text-[13px] font-medium text-stone-600">
                <div>
                  <p className="font-bold text-ocean-900 mb-0.5">Partner With Us</p>
                  <p className="leading-relaxed">Collaborate with CFL to deliver specialized community programs or build local alliances.</p>
                </div>
                <div>
                  <p className="font-bold text-ocean-900 mb-0.5">Be a Community Champion</p>
                  <p className="leading-relaxed">Host a local fundraiser, volunteer, or advocate in your region to raise support.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other donation programmes (migrated from the old site) */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3 px-1">
            <h2 className="display text-2xl sm:text-3xl text-ocean-900">More Ways to Give</h2>
            <span className="text-[11px] font-bold text-stone-600 uppercase tracking-widest">Beyond Support a Home</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-sand-200 rounded-feature p-6 shadow-sm space-y-3">
              <img src={childBackpack} alt="" loading="lazy" decoding="async" className="w-full h-32 object-cover rounded-card" />
              <h3 className="font-bold text-base text-ocean-900">Direct Assistance</h3>
              <p className="text-ember-600 font-bold text-[11px] uppercase tracking-wider">US$20/month per child · US$600/month per class of 30</p>
              <p className="text-stone-600 font-medium text-[12.5px] leading-relaxed">
                Nutritious food, essential education supplies and school fees for a sponsored child, with quarterly progress reports. Class sponsorship supports 30 scholars at once.
              </p>
              <Link to="/donate/monthly" className="inline-block text-[11px] font-bold uppercase tracking-wider text-ocean-700 hover:underline">Give monthly →</Link>
            </div>
            <div className="bg-white border border-sand-200 rounded-feature p-6 shadow-sm space-y-3">
              <img src={familyHug} alt="" loading="lazy" decoding="async" className="w-full h-32 object-cover rounded-card" />
              <h3 className="font-bold text-base text-ocean-900">Indirect Assistance</h3>
              <p className="text-ember-600 font-bold text-[11px] uppercase tracking-wider">US$500 per household</p>
              <p className="text-stone-600 font-medium text-[12.5px] leading-relaxed">
                Conditional and unconditional cash transfers to vulnerable households (three children, mother and father), tied to school attendance, health visits, nutrition and safe hygiene.
              </p>
            </div>
            <div className="bg-white border border-sand-200 rounded-feature p-6 shadow-sm space-y-3">
              <img src={suppliesArrival} alt="" loading="lazy" decoding="async" className="w-full h-32 object-cover rounded-card" />
              <h3 className="font-bold text-base text-ocean-900">Emergency Relief</h3>
              <p className="text-ember-600 font-bold text-[11px] uppercase tracking-wider">Life-saving aid in crises</p>
              <p className="text-stone-600 font-medium text-[12.5px] leading-relaxed">
                Medical aid, shelter, food and water for children affected by armed conflict, floods, famine, earthquakes and disease outbreaks.
              </p>
            </div>
            <div className="bg-white border border-sand-200 rounded-feature p-6 shadow-sm space-y-3">
              <h3 className="font-bold text-base text-ocean-900">Voluntary & Tangible Gifts</h3>
              <p className="text-ember-600 font-bold text-[11px] uppercase tracking-wider">Any amount · Goods welcome</p>
              <p className="text-stone-600 font-medium text-[12.5px] leading-relaxed">
                Any amount is welcome via the custom gift field above. Computers, school supplies and medical equipment are also welcome.
              </p>
              <Link to="/contact" className="inline-block text-[11px] font-bold uppercase tracking-wider text-ocean-700 hover:underline">Contact us →</Link>
            </div>
          </div>
          <details className="bg-white border border-sand-200 rounded-feature p-6 shadow-sm">
            <summary className="cursor-pointer font-bold text-base text-ocean-700">Emergency relief: what a donation provides</summary>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-[12.5px] font-medium text-stone-600">
              {[
                'Tent, blanket, sleeping mat, tarp and rope for a family of 5 — US$45',
                'Hygiene kit (wash, wipes, oral care, purification tablets) per person — US$20',
                'Nine weeks of peanut paste per child — US$5',
                'Shelter and chairs for 30 children — US$500',
                'Baby kit (soap, blanket, cap, sweater) — US$50',
                'Antibiotics, oral rehydration salt and zinc per child — US$50',
                'Sports and games equipment per child or group — US$40',
                'School kit (backpack, pens, books, ruler) per child — US$60',
                'De-worming treatment and micronutrients per child — US$40',
                'Volunteer time to serve Children for Life',
              ].map((item) => (
                <li key={item} className="flex items-start">
                  <span className="text-ember-600 mr-2" aria-hidden="true">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </details>
        </section>

      </div>
    </div>
  );
};

export default Donate;
