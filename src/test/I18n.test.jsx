import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { I18nProvider } from '../i18n/provider';
import Navbar from '../components/Navbar';
import Home from '../pages/Home';

afterEach(() => {
  localStorage.clear();
});

describe('i18n', () => {
  it('defaults to English and switches the navbar to French', async () => {
    const user = userEvent.setup();
    render(
      <HelmetProvider>
        <I18nProvider>
          <MemoryRouter>
            <Navbar />
          </MemoryRouter>
        </I18nProvider>
      </HelmetProvider>
    );

    expect(screen.getAllByText('Donate').length).toBeGreaterThan(0);

    // Open the language dropdown, then pick Français.
    await user.click(screen.getByRole('button', { name: /Language/i }));
    await user.click(screen.getByRole('menuitem', { name: 'Français' }));

    expect(screen.getAllByText('Faire un don').length).toBeGreaterThan(0);
    expect(screen.queryByText('Donate')).not.toBeInTheDocument();
  });

  it('persists the choice and translates the homepage heading', async () => {
    const user = userEvent.setup();
    render(
      <HelmetProvider>
        <I18nProvider>
          <MemoryRouter>
            <Navbar />
            <Home />
          </MemoryRouter>
        </I18nProvider>
      </HelmetProvider>
    );

    expect(screen.getByText('Every Child Deserves a Future')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Language/i }));
    await user.click(screen.getByRole('menuitem', { name: 'Kiswahili' }));

    expect(screen.getByText('Kila Mtoto Anastahili Maisha Bora')).toBeInTheDocument();
    expect(localStorage.getItem('cfl-language')).toBe('sw');
  });

  it('localizes the page metadata and Open Graph locale', async () => {
    const user = userEvent.setup();
    render(
      <HelmetProvider>
        <I18nProvider>
          <MemoryRouter>
            <Navbar />
            <Home />
          </MemoryRouter>
        </I18nProvider>
      </HelmetProvider>
    );

    const ogLocale = () =>
      document.head.querySelector('meta[property="og:locale"]')?.getAttribute('content');

    await waitFor(() =>
      expect(document.title).toBe('Every Child Deserves a Future | Children for Life'),
    );
    expect(ogLocale()).toBe('en_US');

    // Switching language must move the head tags, not just the visible copy.
    await user.click(screen.getByRole('button', { name: /Language/i }));
    await user.click(screen.getByRole('menuitem', { name: 'Français' }));

    await waitFor(() =>
      expect(document.title).toBe('Chaque enfant mérite un avenir | Children for Life'),
    );
    expect(ogLocale()).toBe('fr_FR');
    // No alternate-locale claims: every language shares one URL.
    expect(document.head.querySelectorAll('meta[property="og:locale:alternate"]')).toHaveLength(0);
  });
});
