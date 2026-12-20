import { describe, it, expect, vi, beforeEach, beforeAll } from 'vitest';
import { resetRateLimitStore } from '../../../api/lib/rateLimit.js';

const { sendMock } = vi.hoisted(() => ({ sendMock: vi.fn() }));

vi.mock('resend', () => ({
  Resend: class {
    constructor() {
      this.emails = { send: sendMock };
    }
  },
}));

process.env.RESEND_API_KEY = 'test-key';

let handler;

beforeAll(async () => {
  ({ default: handler } = await import('../../../api/volunteer-apply.js'));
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
  firstName: 'Grace',
  lastName: 'Hopper',
  email: 'grace@example.com',
  expertise: 'education-literacy',
  reason: 'I want to support learning.',
};

const lastEmail = () => sendMock.mock.calls.at(-1)[0];

describe('POST /api/volunteer-apply', () => {
  beforeEach(() => {
    resetRateLimitStore();
    sendMock.mockReset();
    sendMock.mockResolvedValue({ error: null });
  });

  it('rejects anything that is not a POST', async () => {
    const response = res();
    await handler(req({ method: 'GET' }), response);

    expect(response.statusCode).toBe(405);
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('requires names, a valid email, and a known Expertise id', async () => {
    for (const body of [
      { ...validBody, firstName: '' },
      { ...validBody, lastName: '' },
      { ...validBody, email: 'not-an-email' },
      { ...validBody, expertise: 'Education & Literacy' },
      { ...validBody, expertise: undefined },
    ]) {
      const response = res();
      await handler(req({ body }), response);
      expect(response.statusCode).toBe(400);
    }
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('resolves the Expertise label from the catalogue for the staff email', async () => {
    const response = res();
    await handler(req({ body: validBody }), response);

    expect(response.statusCode).toBe(200);
    expect(lastEmail().subject).toBe('Volunteer Application: Grace Hopper');
    expect(lastEmail().html).toContain('Education &amp; Literacy');
    expect(lastEmail().replyTo).toBe('grace@example.com');
  });

  it('escapes HTML and caps the reason', async () => {
    const response = res();
    await handler(
      req({
        body: {
          ...validBody,
          firstName: '<img src=x onerror="alert(1)">',
          reason: 'b'.repeat(3000),
        },
      }),
      response,
    );

    expect(response.statusCode).toBe(200);
    const { html } = lastEmail();
    expect(html).not.toContain('<img src=x');
    expect(html).toContain('&lt;img src=x');
    expect(html).toContain('b'.repeat(2000));
    expect(html).not.toContain('b'.repeat(2001));
  });

  it('surfaces a Resend error as a 500', async () => {
    sendMock.mockResolvedValueOnce({ error: { message: 'nope' } });
    const response = res();
    await handler(req({ body: validBody }), response);

    expect(response.statusCode).toBe(500);
    expect(response.payload.error).toBe('Failed to submit. Please try again.');
  });
});
