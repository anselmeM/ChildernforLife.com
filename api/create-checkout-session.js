import Stripe from 'stripe';
import { resolveOrigin } from './lib/origin.js';
import { rejectIfRateLimited } from './lib/rateLimit.js';
import {
  DONATION_CURRENCY,
  VALIDATION_REASONS,
  campaignBySlug,
  designationById,
  giftFrequencies,
  quoteDonation,
} from '../shared/catalogues.js';

const requiredVars = ['STRIPE_SECRET_KEY'];
const missing = requiredVars.filter(v => !process.env[v]);

if (missing.length) {
  throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

function checkoutErrorMessage(reason) {
  switch (reason) {
    case VALIDATION_REASONS.UNKNOWN_TIER:
      return 'Unknown donation tier.';
    case VALIDATION_REASONS.INVALID_FREQUENCY:
      return 'Please choose a monthly or one-off gift.';
    case VALIDATION_REASONS.UNKNOWN_CAMPAIGN:
      return 'Unknown campaign.';
    case VALIDATION_REASONS.UNKNOWN_DESIGNATION:
      return 'Unknown designation.';
    default:
      return 'Donation amount must be between $1 and $100,000.';
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (rejectIfRateLimited(req, res)) return;

  try {
    const body = req.body || {};
    const legacyFields = ['amount', 'currency', 'tierName', 'tierDesc'];
    if (legacyFields.some((key) => Object.prototype.hasOwnProperty.call(body, key))) {
      return res.status(400).json({ error: 'Unsupported checkout payload.' });
    }

    const { tierId, customTzs, frequency, campaign, designation: rawDesignation, tribute } = body;

    if (typeof frequency !== 'string' || !giftFrequencies.includes(frequency)) {
      return res.status(400).json({ error: checkoutErrorMessage(VALIDATION_REASONS.INVALID_FREQUENCY) });
    }

    const quote = quoteDonation({ tierId, customTzs });
    if (!quote.ok) {
      return res.status(400).json({ error: checkoutErrorMessage(quote.reason) });
    }

    let campaignSlug = '';
    if (campaign !== undefined && campaign !== null && campaign !== '') {
      if (typeof campaign !== 'string' || !campaignBySlug(campaign)) {
        return res.status(400).json({ error: checkoutErrorMessage(VALIDATION_REASONS.UNKNOWN_CAMPAIGN) });
      }
      campaignSlug = campaign;
    }

    let designationId = '';
    if (rawDesignation !== undefined && rawDesignation !== null && rawDesignation !== '') {
      if (typeof rawDesignation !== 'string' || !designationById(rawDesignation)) {
        return res.status(400).json({ error: checkoutErrorMessage(VALIDATION_REASONS.UNKNOWN_DESIGNATION) });
      }
      designationId = rawDesignation;
    }

    const designation = designationId ? designationById(designationId) : null;
    const isSubscription = frequency === 'monthly';
    const productName = designation?.label || quote.tier.name;
    const productDescription = quote.tier.focus;
    const amountInCents = quote.amountInCents;
    const campaignPrefix = campaignSlug ? `${campaignSlug} · ` : '';

    // Tribute details are free text from the client — sanitize (strings only,
    // length-capped) before they go into Stripe metadata.
    const rawTribute = typeof tribute === 'object' && tribute !== null ? tribute : {};
    const cleanTribute = (key) => {
      const value = rawTribute[key];
      return typeof value === 'string' ? value.trim().slice(0, 200) : '';
    };
    const tributeMeta = {
      ...(cleanTribute('honoree') ? { tributeHonoree: cleanTribute('honoree') } : {}),
      ...(cleanTribute('recipientName') ? { tributeRecipientName: cleanTribute('recipientName') } : {}),
      ...(cleanTribute('recipientEmail') ? { tributeRecipientEmail: cleanTribute('recipientEmail') } : {}),
    };

    // Shared by the checkout session and, for subscriptions, the Subscription
    // object itself: Stripe does not copy session metadata onto the created
    // subscription, and future invoices are attributed from the subscription.
    const sessionMetadata = {
      source: 'childrenforlife.com',
      ...(campaignSlug ? { campaign: campaignSlug } : {}),
      ...(designationId ? { designation: designationId } : {}),
      ...tributeMeta,
    };

    const origin = resolveOrigin(req);
    const successUrl = `${origin}/donate/success?session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${origin}/donate?cancelled=true`;

    if (isSubscription) {
      const session = await stripe.checkout.sessions.create({
        mode: 'subscription',
        line_items: [
          {
            price_data: {
              currency: DONATION_CURRENCY,
              product_data: {
                name: `${campaignPrefix}${productName}`,
                description: productDescription,
              },
              unit_amount: amountInCents,
              recurring: { interval: 'monthly' },
            },
            quantity: 1,
          },
        ],
        success_url: successUrl,
        cancel_url: cancelUrl,
        metadata: sessionMetadata,
        subscription_data: { metadata: sessionMetadata },
      });
      return res.status(200).json({ url: session.url });
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: DONATION_CURRENCY,
            product_data: {
              name: `${campaignPrefix}${productName}`,
              description: productDescription,
            },
            unit_amount: amountInCents,
          },
          quantity: 1,
        },
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
      // Always create a customer record so donors can manage gifts via the billing portal.
      customer_creation: 'always',
      metadata: sessionMetadata,
    });

    return res.status(200).json({ url: session.url });
  } catch (error) {
    console.error('Stripe session error:', error);
    return res.status(500).json({ error: 'Unable to process payment. Please try again.' });
  }
}
