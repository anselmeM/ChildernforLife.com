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
  ({ default: handler } = await import('../../../api/career-apply.js'));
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
  firstName: 'Ada',
  lastName: 'Lovelace',
  email: 'ada@example.com',
  position: 'senior-program-manager-wash',
  note: 'I would love to help.',
};

const lastEmail = () => sendMock.mock.calls.at(-1)[0];

describe('POST /api/career-apply', () => {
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

  it('requires names, a valid email, and a known Position id', async () => {
    for (const body of [
      { ...validBody, firstName: '' },
      { ...validBody, lastName: '' },
      { ...validBody, email: 'not-an-email' },
      { ...validBody, position: 'Senior Program Manager (WASH)' },
      { ...validBody, position: undefined },
    ]) {
      const response = res();
      await handler(req({ body }), response);
      expect(response.statusCode).toBe(400);
    }
    expect(sendMock).not.toHaveBeenCalled();
  });

  it('accepts the general application Position id', async () => {
    const response = res();
    await handler(req({ body: { ...validBody, position: 'general-application' } }), response);

    expect(response.statusCode).toBe(200);
    expect(lastEmail().subject).toBe('Job Application: General application');
  });

  it('resolves the Position label from the catalogue for the staff email', async () => {
    const response = res();
    await handler(req({ body: validBody }), response);

    expect(response.statusCode).toBe(200);
    expect(lastEmail().subject).toBe('Job Application: Senior Program Manager (WASH)');
    expect(lastEmail().html).toContain('Senior Program Manager (WASH)');
    expect(lastEmail().replyTo).toBe('ada@example.com');
  });

  it('escapes HTML and caps the cover note', async () => {
    const response = res();
    await handler(
      req({
        body: {
          ...validBody,
          firstName: '<img src=x onerror="alert(1)">',
          note: 'a'.repeat(3000),
        },
      }),
      response,
    );

    expect(response.statusCode).toBe(200);
    const { html } = lastEmail();
    expect(html).not.toContain('<img src=x');
    expect(html).toContain('&lt;img src=x');
    expect(html).toContain('a'.repeat(2000));
    expect(html).not.toContain('a'.repeat(2001));
  });

  it('surfaces a Resend error as a 500', async () => {
    sendMock.mockResolvedValueOnce({ error: { message: 'nope' } });
    const response = res();
    await handler(req({ body: validBody }), response);

    expect(response.statusCode).toBe(500);
    expect(response.payload.error).toBe('Failed to submit. Please try again.');
  });
});
