import { useState } from 'react';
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
  MAX_DONATION_TZS,
  MAX_DONATION_USD,
  MIN_DONATION_TZS,
  MIN_DONATION_USD,
  TZS_PER_USD,
  VALIDATION_REASONS,
  donationTierById,
  fixedDonationTiers,
  tzsToUsd,
  validateCustomTzs,
} from '../../shared/catalogues.js';

const CUSTOM_AMOUNT_ID = 'custom-tzs-amount';
const CUSTOM_AMOUNT_ERROR_ID = 'custom-tzs-amount-error';

// Translation keys for the sponsorship designations the checkout API accepts.
const SPONSORSHIP_LABEL_KEYS = {
  'child-sponsorship': 'checkout.childSponsorship',
  'class-sponsorship': 'checkout.classSponsorship',
};

const formatTzs = (tzs) => `TZS ${tzs.toLocaleString('en-US')}`;
const formatUsdApprox = (tzs) => `US$${tzsToUsd(tzs).toLocaleString('en-US')} approx.`;

function customAmountMessage(reason) {
  switch (reason) {
    case VALIDATION_REASONS.REQUIRED:
      return 'Enter an amount in TZS.';
    case VALIDATION_REASONS.NOT_INTEGER:
      return 'Enter a whole number of TZS — the shilling has no cents.';
    case VALIDATION_REASONS.BELOW_MINIMUM:
      return `The minimum gift is TZS ${MIN_DONATION_TZS.toLocaleString()} (about US$${MIN_DONATION_USD}).`;
    case VALIDATION_REASONS.ABOVE_MAXIMUM:
      return `The maximum single gift is TZS ${MAX_DONATION_TZS.toLocaleString()} (about US$${MAX_DONATION_USD.toLocaleString()}).`;
    default:
      return 'Enter a valid amount in TZS.';
  }
}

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
  const customError = customCheck && !customCheck.ok ? customAmountMessage(customCheck.reason) : '';
  const isTierSelected = (tierId) => selectedTier === tierId && !hasCustomAmount;

  const selectedTierObj = donationTierById(selectedTier);
  const displayAmountText = hasCustomAmount
    ? (customCheck.ok ? formatTzs(customCheck.tzs) : 'TZS —')
    : (selectedTierObj ? `${formatTzs(selectedTierObj.valueTzs)} (${formatUsdApprox(selectedTierObj.valueTzs)})` : 'TZS 0');
  const submitDisabled = isProcessing || (hasCustomAmount && !customCheck.ok);

  const handleDonation = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (hasCustomAmount && !customCheck.ok) {
      document.getElementById(CUSTOM_AMOUNT_ID)?.focus();
      return;
    }

    const payload = {
      tierId: hasCustomAmount ? 'custom' : selectedTier,
      ...(hasCustomAmount ? { customTzs: customAmount } : {}),
      frequency,
      campaign: campaign ? campaign.slug : '',
      designation: designation || '',
      tribute,
    };

    setIsProcessing(true);

    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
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
        <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-meta font-medium text-sand-100">
          <li>{t('donate.secureCheckout')}</li>
          <li>{t('donate.trustReceipt')}</li>
          <li>{t('home.trustUpdates')}</li>
        </ul>
      </PageHero>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10 sm:space-y-12">

        {(wasCancelled || (tribute && tribute.honoree) || designation || errorMessage || campaign) && (
          <div className="space-y-4">
            {wasCancelled && (
              <div className="bg-warning-50 border border-warning-200 rounded-panel p-5 text-center">
                <p className="text-warning-800 font-semibold text-sm">{t('checkout.cancelled')}</p>
              </div>
            )}

            {tribute && tribute.honoree && (
              <div className="bg-white border border-sand-200 rounded-panel p-5">
                <p className="text-eyebrow font-semibold text-ember-700">{t('checkout.tributeGift')}</p>
                <p className="font-semibold text-ocean-900 text-sm mt-1">
                  {t('checkout.inHonorOf')} {tribute.honoree}
                </p>
                {tribute.recipientName && (
                  <p className="text-stone-600 font-medium text-body-sm mt-1">
                    {t('checkout.notificationCardTo')} {tribute.recipientName}
                  </p>
                )}
              </div>
            )}

            {designation && (
              <div className="bg-white border border-sand-200 rounded-panel p-5">
                <p className="text-eyebrow font-semibold text-ocean-700">{t('checkout.directAssistance')}</p>
                <p className="font-semibold text-ocean-900 text-sm mt-1">
                  {SPONSORSHIP_LABEL_KEYS[designation] ? t(SPONSORSHIP_LABEL_KEYS[designation]) : designation}
                </p>
              </div>
            )}

            {errorMessage && (
              <div className="bg-danger-50 border border-danger-200 rounded-panel p-5 text-center">
                <p role="alert" className="text-danger-800 font-semibold text-sm">{errorMessage}</p>
              </div>
            )}

            {campaign && (
              <div className="bg-white border border-sand-200 rounded-panel p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-eyebrow font-semibold text-ocean-700">{t('checkout.supportingCampaign')}</p>
                  <p className="font-semibold text-ocean-900 text-sm mt-1">{t(campaign.nameKey)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSearchParams({}, { replace: true })}
                  className="text-xs font-semibold text-stone-600 underline underline-offset-4 hover:text-ocean-900 shrink-0"
                >
                  {t('checkout.remove')}
                </button>
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">

          {/* Left: programme intro + impact tiers (desktop column; contents on mobile) */}
          <div className="contents lg:col-span-7 lg:block lg:space-y-8">

            <section className="order-1 bg-white rounded-panel p-6 sm:p-8 border border-sand-200 space-y-4">
              <h2 className="display text-2xl sm:text-3xl text-ocean-900">
                {t('donate.howItWorks')}
              </h2>
              <p className="text-stone-600 font-medium text-body leading-relaxed max-w-3xl">
                “Listening First, Acting Next” is CFL’s donation programme that supports children’s homes (orphanages and safe shelters) with what they need most based on their own priorities. We work with each home to agree on a practical support plan and then fund (or procure) essentials that keep children safe, healthy, learning, and thriving.
              </p>
              <p className="text-stone-600 font-medium text-body-sm leading-relaxed max-w-3xl">
                You can support a home through one-off giving or monthly sponsorship. Monthly giving creates stability and allows homes to plan; one-off gifts help respond to urgent gaps (food stock-outs, repairs, back-to-school needs). Final allocations depend on each home's priorities (nutrition, health, education, protection).
              </p>
            </section>

            <section aria-labelledby="tier-heading" className="order-2 space-y-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
                <h2 id="tier-heading" className="display text-2xl sm:text-3xl text-ocean-900">
                  {t('donate.choosePath')}
                </h2>
                <span className="text-eyebrow font-semibold text-stone-600">{t('donate.selectTier')}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {fixedDonationTiers.map((tier) => (
                  <button
                    type="button"
                    key={tier.id}
                    onClick={() => {
                      setSelectedTier(tier.id);
                      setCustomAmount('');
                    }}
                    aria-pressed={isTierSelected(tier.id)}
                    className={`text-left bg-white border rounded-panel p-5 sm:p-6 cursor-pointer relative flex flex-col justify-between gap-4 transition-colors ${
                      isTierSelected(tier.id)
                        ? 'border-ember-600 bg-sand-50'
                        : 'border-sand-200 hover:border-ocean-900'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-lora font-semibold text-ocean-900 text-base">{tier.name}</h3>
                        {isTierSelected(tier.id) && (
                          <span
                            aria-hidden="true"
                            className="motion-status w-5 h-5 rounded-control bg-ember-600 flex items-center justify-center text-white text-xs font-semibold shrink-0"
                          >
                            ✓
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-baseline gap-x-1.5">
                        <span className="text-ocean-900 font-semibold text-lg">{formatTzs(tier.valueTzs)}</span>
                        <span className="text-stone-600 font-medium text-xs">({formatUsdApprox(tier.valueTzs)})</span>
                      </div>
                      <p className="text-eyebrow font-semibold text-ember-700">{tier.focus}</p>
                    </div>
                    <p className="text-stone-600 font-medium text-body-sm leading-relaxed border-t border-sand-200 pt-3">
                      {tier.desc}
                    </p>
                  </button>
                ))}
              </div>
            </section>

            {/* What your support funds description */}
            <div className="order-4 bg-white border border-sand-200 rounded-panel p-6 sm:p-8 space-y-3">
              <h3 className="font-lora text-lg font-semibold text-ocean-900">What your support funds:</h3>
              <p className="text-stone-600 font-medium text-body-sm leading-relaxed">
                Final allocations depend on each home’s priorities. Donations typically support: nutrition, health & wellbeing, education, protection & dignity (including menstrual health), and home readiness (small repairs, lighting, locks, water access). Costs vary by home size and location. CFL confirms needs through a short assessment and agrees on a budget with the home’s leadership before support is delivered.
              </p>
            </div>
          </div>

          {/* Right: donation form + transparency (form moves above "what your support funds" on mobile) */}
          <div className="contents lg:col-span-5 lg:block lg:space-y-6">

            <form onSubmit={handleDonation} className="order-3 bg-white border border-sand-200 rounded-panel p-6 sm:p-8 space-y-6">
              <h2 className="display text-2xl text-ocean-900">{t('donate.donationDetails')}</h2>

              {/* Frequency selector */}
              <fieldset className="space-y-2">
                <legend className="block text-eyebrow font-semibold text-stone-600 mb-1">
                  {t('donate.sponsorshipType')}
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    role="radio"
                    aria-checked={frequency === 'monthly'}
                    onClick={() => setFrequency('monthly')}
                    className={`py-3 rounded-control text-eyebrow font-semibold border transition-colors ${
                      frequency === 'monthly'
                        ? 'bg-ocean-700 border-ocean-700 text-white'
                        : 'bg-white border-sand-200 text-stone-600 hover:bg-sand-50'
                    }`}
                  >
                    {t('donate.monthly')}
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={frequency === 'one-off'}
                    onClick={() => setFrequency('one-off')}
                    className={`py-3 rounded-control text-eyebrow font-semibold border transition-colors ${
                      frequency === 'one-off'
                        ? 'bg-ocean-700 border-ocean-700 text-white'
                        : 'bg-white border-sand-200 text-stone-600 hover:bg-sand-50'
                    }`}
                  >
                    {t('donate.oneOff')}
                  </button>
                </div>
              </fieldset>

              {/* Selected tier / custom amount display */}
              <div className="space-y-3.5 bg-sand-50 rounded-panel p-4 border border-sand-200">
                <div className="flex justify-between items-center gap-3">
                  <span className="text-meta font-semibold text-stone-600">{t('donate.totalGift')}</span>
                  <span className="text-ocean-900 font-semibold text-sm text-right">{displayAmountText}</span>
                </div>

                {/* Custom Amount input */}
                <div>
                  <label htmlFor={CUSTOM_AMOUNT_ID} className="block text-eyebrow font-semibold text-stone-600 mb-1.5">
                    {t('donate.customTzs')}
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-2.5 text-stone-600 font-semibold text-xs" aria-hidden="true">
                      TZS
                    </span>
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
                      className={`w-full bg-white border rounded-control pl-11 pr-2 py-3 text-sm font-medium focus:outline-none ${
                        customError ? 'border-danger-300 focus:border-danger-500' : 'border-sand-200 focus:border-ocean-900'
                      }`}
                    />
                  </div>
                  {customError && (
                    <p id={CUSTOM_AMOUNT_ERROR_ID} role="alert" className="mt-1.5 text-meta font-semibold text-danger-600">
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
                <p className="text-center text-meta font-medium text-stone-600">
                  {t('donate.secureCheckout')}
                </p>
              </div>
            </form>

            {/* Transparency & updates widget */}
            <div className="order-5 bg-white border border-sand-200 rounded-panel p-6 space-y-4">
              <h3 className="font-lora text-lg font-semibold text-ocean-900 border-b border-sand-200 pb-2">
                Transparency & updates
              </h3>
              <p className="text-stone-600 font-medium text-body-sm leading-relaxed">
                Every sponsor receives complete transparency regarding their donation's impact:
              </p>
              <ul className="space-y-3 text-body-sm font-medium text-stone-600">
                <li className="border-l-2 border-sand-200 pl-3">
                  <strong className="font-semibold text-ocean-900">Support summary:</strong> Details what was paid for, when, and why.
                </li>
                <li className="border-l-2 border-sand-200 pl-3">
                  <strong className="font-semibold text-ocean-900">Consent-based photos:</strong> Where safeguarding is fully respected.
                </li>
                <li className="border-l-2 border-sand-200 pl-3">
                  <strong className="font-semibold text-ocean-900">Quarterly impact updates:</strong> Review progress against the home's plan.
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Other ways you can support */}
        <section aria-labelledby="other-ways-heading" className="space-y-5">
          <h2 id="other-ways-heading" className="display text-2xl sm:text-3xl text-ocean-900 px-1">
            Other ways you can support
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <MatchingGiftForm />
            <GiftAidForm />
            <CryptoGiving />
            <div className="bg-white border border-sand-200 rounded-panel p-6 space-y-4">
              <h3 className="font-lora text-lg font-semibold text-ocean-900">More ways to help</h3>
              <div className="space-y-4 text-body-sm font-medium text-stone-600">
                <div>
                  <p className="font-semibold text-ocean-900 mb-0.5">Partner with us</p>
                  <p className="leading-relaxed">Collaborate with CFL to deliver specialized community programs or build local alliances.</p>
                </div>
                <div>
                  <p className="font-semibold text-ocean-900 mb-0.5">Be a community champion</p>
                  <p className="leading-relaxed">Host a local fundraiser, volunteer, or advocate in your region to raise support.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other donation programmes (migrated from the old site) */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-baseline gap-3 px-1">
            <h2 className="display text-2xl sm:text-3xl text-ocean-900">More ways to give</h2>
            <span className="text-eyebrow font-semibold text-stone-600">Beyond Support a Home</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-sand-200 rounded-panel p-6 space-y-3">
              <img src={childBackpack} alt="" loading="lazy" decoding="async" className="w-full h-32 object-cover" />
              <h3 className="font-lora text-lg font-semibold text-ocean-900">Direct assistance</h3>
              <p className="text-eyebrow font-semibold text-ember-700">US$20/month per child · US$600/month per class of 30</p>
              <p className="text-stone-600 font-medium text-body-sm leading-relaxed">
                Nutritious food, essential education supplies and school fees for a sponsored child, with quarterly progress reports. Class sponsorship supports 30 scholars at once.
              </p>
              <Link to="/donate/monthly" className="inline-flex text-sm font-semibold text-ember-700 underline underline-offset-4 hover:text-ember-700">
                Give monthly
              </Link>
            </div>
            <div className="bg-white border border-sand-200 rounded-panel p-6 space-y-3">
              <img src={familyHug} alt="" loading="lazy" decoding="async" className="w-full h-32 object-cover" />
              <h3 className="font-lora text-lg font-semibold text-ocean-900">Indirect assistance</h3>
              <p className="text-eyebrow font-semibold text-ember-700">US$500 per household</p>
              <p className="text-stone-600 font-medium text-body-sm leading-relaxed">
                Conditional and unconditional cash transfers to vulnerable households (three children, mother and father), tied to school attendance, health visits, nutrition and safe hygiene.
              </p>
            </div>
            <div className="bg-white border border-sand-200 rounded-panel p-6 space-y-3">
              <img src={suppliesArrival} alt="" loading="lazy" decoding="async" className="w-full h-32 object-cover" />
              <h3 className="font-lora text-lg font-semibold text-ocean-900">Emergency relief</h3>
              <p className="text-eyebrow font-semibold text-ember-700">Life-saving aid in crises</p>
              <p className="text-stone-600 font-medium text-body-sm leading-relaxed">
                Medical aid, shelter, food and water for children affected by armed conflict, floods, famine, earthquakes and disease outbreaks.
              </p>
            </div>
            <div className="bg-white border border-sand-200 rounded-panel p-6 space-y-3">
              <h3 className="font-lora text-lg font-semibold text-ocean-900">Voluntary & tangible gifts</h3>
              <p className="text-eyebrow font-semibold text-ember-700">Any amount · Goods welcome</p>
              <p className="text-stone-600 font-medium text-body-sm leading-relaxed">
                Any amount is welcome via the custom gift field above. Computers, school supplies and medical equipment are also welcome.
              </p>
              <Link to="/contact" className="inline-flex text-sm font-semibold text-ember-700 underline underline-offset-4 hover:text-ember-700">
                Contact us
              </Link>
            </div>
          </div>
          <details className="bg-white border border-sand-200 rounded-panel p-6">
            <summary className="cursor-pointer font-semibold text-base text-ocean-900">
              Emergency relief: what a donation provides
            </summary>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-body-sm font-medium text-stone-600">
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
                <li key={item} className="border-l-2 border-sand-200 pl-3">{item}</li>
              ))}
            </ul>
          </details>
        </section>

      </div>
    </div>
  );
};

export default Donate;
