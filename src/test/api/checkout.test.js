import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import { CANONICAL_ORIGIN } from '../../../api/lib/origin.js';
import { resetRateLimitStore } from '../../../api/lib/rateLimit.js';

const { createMock } = vi.hoisted(() => ({ createMock: vi.fn() }));

vi.mock('stripe', () => ({
  default: class {
    constructor() {
      this.checkout = { sessions: { create: createMock } };
    }
  },
}));

process.env.STRIPE_SECRET_KEY = 'sk_test_dummy';

let handler;

beforeAll(async () => {
  ({ default: handler } = await import('../../../api/create-checkout-session.js'));
});

const req = ({ method = 'POST', body = {}, headers = {} } = {}) => ({ method, body, headers });

const res = () => {
  const response = { statusCode: null, payload: null, headers: {} };
  response.status = (code) => {
    response.statusCode = code;
    return response;
  };
  response.json = (payload) => {
    response.payload = payload;
    return response;
  };
  response.setHeader = (key, value) => {
    response.headers[key.toLowerCase()] = value;
  };
  return response;
};

const validBody = {
  tierId: 'starter',
  frequency: 'one-off',
  campaign: 'clean-water-schools',
};

const createdSession = () => createMock.mock.calls.at(-1)[0];
const lineItem = () => createdSession().line_items[0].price_data;

describe('POST /api/create-checkout-session', () => {
  beforeEach(() => {
    resetRateLimitStore();
    createMock.mockReset();
    createMock.mockResolvedValue({ url: 'https://checkout.stripe.com/test' });
  });

  it('derives amount, currency and product text from the shared catalogue', async () => {
    const response = res();
    await handler(req({ body: validBody }), response);

    expect(response.statusCode).toBe(200);
    expect(lineItem().currency).toBe('usd');
    expect(lineItem().unit_amount).toBe(10000);
    expect(lineItem().product_data).toMatchObject({
      name: 'clean-water-schools · Starter Support',
      description: 'Hygiene & basic learning needs',
    });
    expect(createdSession().mode).toBe('payment');
  });

  it('creates a monthly subscription for a fixed tier', async () => {
    const response = res();
    await handler(req({ body: { tierId: 'whole', frequency: 'monthly' } }), response);

    expect(response.statusCode).toBe(200);
    expect(createdSession().mode).toBe('subscription');
    expect(lineItem().unit_amount).toBe(100000);
    expect(lineItem().recurring).toEqual({ interval: 'monthly' });
    expect(createdSession().subscription_data.metadata).toEqual({ source: 'childrenforlife.com' });
  });

  it('labels and records an allowlisted Designation', async () => {
    const response = res();
    await handler(
      req({ body: { ...validBody, frequency: 'monthly', designation: 'child-sponsorship' } }),
      response,
    );

    expect(response.statusCode).toBe(200);
    expect(lineItem().product_data.name).toBe('clean-water-schools · Child Sponsorship');
    expect(createdSession().metadata.designation).toBe('child-sponsorship');
    // Stripe does not copy session metadata to the Subscription; it must be set there too.
    expect(createdSession().subscription_data.metadata.designation).toBe('child-sponsorship');
  });

  it('records the Designation on one-time gifts as well', async () => {
    const response = res();
    await handler(req({ body: { ...validBody, designation: 'class-sponsorship' } }), response);

    expect(response.statusCode).toBe(200);
    expect(lineItem().product_data.name).toBe('clean-water-schools · Class Sponsorship (30 students)');
    expect(createdSession().metadata.designation).toBe('class-sponsorship');
    expect(createdSession().subscription_data).toBeUndefined();
  });

  it('resolves a valid custom TZS amount on the server', async () => {
    const response = res();
    await handler(
      req({ body: { tierId: 'custom', customTzs: '150000', frequency: 'monthly' } }),
      response,
    );

    expect(response.statusCode).toBe(200);
    expect(lineItem().unit_amount).toBe(6000);
    expect(lineItem().product_data).toMatchObject({
      name: 'Custom Donation',
      description: 'Custom amount donation',
    });
  });

  it.each(['', '0', '-5000', '1500.5', 'abc', '1e999'])(
    'rejects invalid custom TZS input %j without calling Stripe',
    async (customTzs) => {
      const response = res();
      await handler(req({ body: { tierId: 'custom', customTzs, frequency: 'one-off' } }), response);

      expect(response.statusCode).toBe(400);
      expect(response.payload.error).toBe('Donation amount must be between $1 and $100,000.');
      expect(createMock).not.toHaveBeenCalled();
    },
  );

  it('rejects unknown tiers and missing tiers without calling Stripe', async () => {
    for (const tierId of ['does-not-exist', undefined, 'Starter Support']) {
      const response = res();
      await handler(req({ body: { ...validBody, tierId } }), response);
      expect(response.statusCode, `tierId=${tierId}`).toBe(400);
      expect(response.payload.error).toBe('Unknown donation tier.');
    }
    expect(createMock).not.toHaveBeenCalled();
  });

  it('rejects missing and unknown frequencies without calling Stripe', async () => {
    for (const frequency of [undefined, 'weekly', 'one-time', '']) {
      const response = res();
      await handler(req({ body: { ...validBody, frequency } }), response);
      expect(response.statusCode, `frequency=${frequency}`).toBe(400);
      expect(response.payload.error).toBe('Please choose a monthly or one-off gift.');
    }
    expect(createMock).not.toHaveBeenCalled();
  });

  it('rejects unknown Campaign and Designation values instead of silently dropping them', async () => {
    const unknownCampaign = res();
    await handler(req({ body: { ...validBody, campaign: 'not-a-campaign' } }), unknownCampaign);
    expect(unknownCampaign.statusCode).toBe(400);
    expect(unknownCampaign.payload.error).toBe('Unknown campaign.');

    const unknownDesignation = res();
    await handler(req({ body: { ...validBody, designation: 'not-a-designation' } }), unknownDesignation);
    expect(unknownDesignation.statusCode).toBe(400);
    expect(unknownDesignation.payload.error).toBe('Unknown designation.');

    expect(createMock).not.toHaveBeenCalled();
  });

  it('rejects legacy payload fields instead of accepting the old contract', async () => {
    for (const legacy of [
      { amount: 10000 },
      { currency: 'usd' },
      { tierName: 'Starter Support' },
      { tierDesc: 'Hygiene & basic learning needs' },
    ]) {
      const response = res();
      await handler(req({ body: { ...validBody, ...legacy } }), response);
      expect(response.statusCode).toBe(400);
      expect(response.payload.error).toBe('Unsupported checkout payload.');
    }

    const oldOnly = res();
    await handler(
      req({
        body: {
          amount: 10000,
          currency: 'usd',
          frequency: 'one-off',
          tierName: 'Starter Support',
          tierDesc: 'Hygiene & basic learning needs',
        },
      }),
      oldOnly,
    );
    expect(oldOnly.statusCode).toBe(400);
    expect(createMock).not.toHaveBeenCalled();
  });

  it('caps and escapes tribute metadata', async () => {
    const response = res();
    await handler(
      req({
        body: {
          ...validBody,
          tribute: {
            honoree: `  ${'a'.repeat(300)}  `,
            recipientName: 42,
            recipientEmail: 'mom@example.com',
          },
        },
      }),
      response,
    );

    expect(response.statusCode).toBe(200);
    expect(createdSession().metadata.tributeHonoree).toHaveLength(200);
    expect(createdSession().metadata.tributeRecipientName).toBeUndefined();
    expect(createdSession().metadata.tributeRecipientEmail).toBe('mom@example.com');
  });

  it('does not fail with a 500 on an empty body', async () => {
    const response = res();
    await handler(req({ body: undefined }), response);
    expect(response.statusCode).toBe(400);
  });

  // The post-payment destination must never be attacker-controlled.
  it('ignores a hostile Origin and redirects back to the canonical site', async () => {
    const response = res();
    await handler(
      req({ body: validBody, headers: { origin: 'https://evil-gift.vercel.app' } }),
      response,
    );

    expect(response.statusCode).toBe(200);
    expect(createdSession().success_url).toBe(
      `${CANONICAL_ORIGIN}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
    );
    expect(createdSession().cancel_url).toBe(`${CANONICAL_ORIGIN}/donate?cancelled=true`);
  });

  it('is a POST-only endpoint', async () => {
    const response = res();
    await handler(req({ method: 'GET', body: validBody }), response);

    expect(response.statusCode).toBe(405);
    expect(createMock).not.toHaveBeenCalled();
  });
});
