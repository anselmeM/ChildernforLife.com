import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

import Home from '../pages/Home';

const renderHome = () =>
  render(
    <HelmetProvider>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </HelmetProvider>,
  );

describe('Home layout and content', () => {
  it('makes Donate the primary hero action and links to Who We Are', () => {
    renderHome();

    const hero = within(screen.getByRole('heading', { level: 1 }).closest('section'));
    expect(hero.getByRole('link', { name: /^Donate$/i })).toHaveAttribute('href', '/donate');
    expect(hero.getByRole('link', { name: /Who We Are/i })).toHaveAttribute('href', '/about/who');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Every Child Deserves a Future/i);
    expect(screen.queryByText(/See our impact/i)).not.toBeInTheDocument();
  });

  it('lists real dated news updates without a carousel', () => {
    renderHome();

    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getByRole('link', { name: /Listening First, Acting Next/i })).toHaveAttribute(
      'href',
      '/news/listening-first-acting-next',
    );
    expect(screen.queryByRole('button', { name: /Next story/i })).not.toBeInTheDocument();
  });

  it('renders captioned figures and exactly one newsletter form', () => {
    const { container } = renderHome();

    const figures = container.querySelectorAll('figure');
    expect(figures).toHaveLength(5);
    const captions = [...container.querySelectorAll('figcaption')].map((c) => c.textContent);
    expect(captions.some((text) => /Volunteers, residents and children/i.test(text))).toBe(true);
    expect(screen.getAllByLabelText('Email (required)')).toHaveLength(1);
  });

  it('shows verified allocation facts instead of unverified global stats', () => {
    renderHome();

    expect(screen.getByText('75%')).toBeInTheDocument();
    expect(screen.getByText('10%')).toBeInTheDocument();
    expect(screen.getByText('15%')).toBeInTheDocument();
    expect(screen.queryByText(/3\.2M/i)).not.toBeInTheDocument();
  });
});
