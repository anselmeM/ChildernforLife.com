import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import Donate from '../pages/Donate';

describe('Donation Flow', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  it('displays error when API call fails', async () => {
    global.fetch.mockRejectedValueOnce(new Error('Network error'));

    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole('button', { name: /Confirm Gift/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Unable to connect/)).toBeInTheDocument();
    });
  });

  it('displays error when API returns error', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({ error: 'Test error' }),
    });

    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );

    const submitButton = screen.getByRole('button', { name: /Confirm Gift/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/Test error/)).toBeInTheDocument();
    });
  });

  it('toggles between monthly and one-off frequency', async () => {
    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );

    const oneOffButton = screen.getByText('One-off');
    await userEvent.click(oneOffButton);
    expect(oneOffButton).toHaveClass('bg-ocean-700');

    const monthlyButton = screen.getByText('Monthly');
    await userEvent.click(monthlyButton);
    expect(monthlyButton).toHaveClass('bg-ocean-700');
  });

  it('selects a tier and shows checkmark', async () => {
    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );

    const tier = screen.getByText('Starter Support');
    await userEvent.click(tier);

    const checkmarkIcons = screen.getAllByText('✓');
    expect(checkmarkIcons.length).toBe(1);
  });

  it('shows cancelled banner when ?cancelled=true in URL', () => {
    render(
      <MemoryRouter initialEntries={['/donate?cancelled=true']}>
        <Donate />
      </MemoryRouter>
    );

    expect(screen.getByText(/not completed/)).toBeInTheDocument();
  });

  it('shows campaign banner and sends campaign slug when ?campaign= is set', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ url: 'https://checkout.stripe.com/test' }),
    });

    render(
      <MemoryRouter initialEntries={['/donate?campaign=clean-water-schools']}>
        <Donate />
      </MemoryRouter>
    );

    expect(screen.getByText(/Supporting campaign/)).toBeInTheDocument();
    expect(screen.getByText(/Clean Water for Schools/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Confirm Gift/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/create-checkout-session',
        expect.objectContaining({
          method: 'POST',
          body: expect.stringContaining('"campaign":"clean-water-schools"'),
        }),
      );
    });
  });

  it('renders the employer matching gift form', () => {
    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );

    expect(screen.getByText(/Employer Matching Gift/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Request a Match/i })).toBeInTheDocument();
  });

  // Every tier must charge exactly the USD figure printed on its card. The
  // 4th tier used to advertise US$600 while charging US$1,000.
  it.each([
    ['Starter Support', 10000],
    ['Core Care', 20000],
    ['Strong Foundation', 40000],
    ['Whole Home Sponsor', 100000],
  ])('charges %s at the price on its card (%i cents)', async (tierName, expectedCents) => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ url: 'https://checkout.stripe.com/test' }),
    });

    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByText(tierName));
    fireEvent.click(screen.getByRole('button', { name: /Confirm Gift/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalled();
    });

    const [, options] = global.fetch.mock.calls.at(-1);
    expect(JSON.parse(options.body)).toMatchObject({ amount: expectedCents, currency: 'usd' });
  });

  it('prefills the custom amount from the monthly page state', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ url: 'https://checkout.stripe.com/test' }),
    });

    render(
      <MemoryRouter initialEntries={[{ pathname: '/donate', state: { amountUsd: 35, frequency: 'monthly' } }]}>
        <Donate />
      </MemoryRouter>
    );

    // $35 → TZS 87,500 → 3500 cents
    expect(screen.getByLabelText('Or enter custom TZS amount')).toHaveValue(87500);

    fireEvent.click(screen.getByRole('button', { name: /Confirm Gift/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/create-checkout-session',
        expect.objectContaining({
          method: 'POST',
          body: expect.stringContaining('"amount":3500'),
        }),
      );
    });
  });

  it('carries a sponsorship designation from the monthly page into checkout', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ url: 'https://checkout.stripe.com/test' }),
    });

    render(
      <MemoryRouter initialEntries={[{ pathname: '/donate', state: { amountUsd: 20, frequency: 'monthly', designation: 'child-sponsorship' } }]}>
        <Donate />
      </MemoryRouter>
    );

    expect(screen.getByText('Child Sponsorship')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Confirm Gift/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/create-checkout-session',
        expect.objectContaining({
          method: 'POST',
          body: expect.stringContaining('"designation":"child-sponsorship"'),
        }),
      );
    });
  });

  it('shows a tribute banner and sends tribute details with the gift', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ url: 'https://checkout.stripe.com/test' }),
    });

    render(
      <MemoryRouter
        initialEntries={[{
          pathname: '/donate',
          state: { tribute: { honoree: 'Grandma Ruth', recipientName: 'Mom', recipientEmail: 'mom@example.com' } },
        }]}
      >
        <Donate />
      </MemoryRouter>
    );

    expect(screen.getByText('In honor of Grandma Ruth')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Confirm Gift/i }));

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        '/api/create-checkout-session',
        expect.objectContaining({
          method: 'POST',
          body: expect.stringContaining('"honoree":"Grandma Ruth"'),
        }),
      );
    });
  });

  it('blocks an invalid custom amount and never calls the API', async () => {
    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );

    const input = screen.getByLabelText('Or enter custom TZS amount');
    fireEvent.change(input, { target: { value: '-5000' } });

    expect(screen.getByRole('alert')).toHaveTextContent(/minimum gift/i);
    expect(input).toHaveAttribute('aria-invalid', 'true');

    const submit = screen.getByRole('button', { name: /Enter a valid TZS amount/i });
    expect(submit).toBeDisabled();

    // Enter inside the input still submits the form — the handler must guard too.
    fireEvent.submit(input.closest('form'));
    await waitFor(() => expect(global.fetch).not.toHaveBeenCalled());
  });

  it('treats a typed 0 as invalid instead of silently charging the selected tier', async () => {
    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText('Or enter custom TZS amount'), {
      target: { value: '0' },
    });

    expect(screen.getByRole('alert')).toHaveTextContent(/minimum gift/i);
    fireEvent.click(screen.getByRole('button', { name: /Enter a valid TZS amount/i }));

    await waitFor(() => expect(global.fetch).not.toHaveBeenCalled());
  });

  it('sends a valid custom amount converted at the documented rate', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ url: 'https://checkout.stripe.com/test' }),
    });

    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );

    fireEvent.change(screen.getByLabelText('Or enter custom TZS amount'), {
      target: { value: '150000' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Confirm Gift of TZS 150,000/i }));

    await waitFor(() => expect(global.fetch).toHaveBeenCalled());

    const [, options] = global.fetch.mock.calls.at(-1);
    // TZS 150,000 ÷ 2500 = US$60 = 6000 cents
    expect(JSON.parse(options.body)).toMatchObject({
      amount: 6000,
      tierName: 'Custom Donation',
      tierDesc: 'Custom amount donation',
    });
  });

  it('surfaces a clear error when the API returns non-JSON', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
      json: () => Promise.reject(new Error('Unexpected token < in JSON')),
    });

    render(
      <MemoryRouter>
        <Donate />
      </MemoryRouter>
    );

    fireEvent.click(screen.getByRole('button', { name: /Confirm Gift/i }));

    await waitFor(() => {
      expect(screen.getByText(/Something went wrong/)).toBeInTheDocument();
    });
  });
});
