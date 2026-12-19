import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

// The scroll-reveal animations need gsap + ScrollTrigger and a real layout;
// jsdom has neither, and this file only exercises hero links and carousel state.
vi.mock('../hooks/useScrollReveal', () => ({ default: () => ({ current: null }) }));

import Home from '../pages/Home';

const renderHome = () => {
  const result = render(
    <HelmetProvider>
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    </HelmetProvider>,
  );
  const slides = () => result.container.querySelectorAll('[aria-roledescription="slide"]');
  return { ...result, slides };
};

describe('Home hero and carousel', () => {
  it('makes Donate the primary hero action and links to the impact section', () => {
    renderHome();

    const hero = within(screen.getByRole('heading', { level: 1 }).closest('section'));
    expect(hero.getByRole('link', { name: /Donate now/i })).toHaveAttribute('href', '/donate');
    expect(hero.getByRole('link', { name: /See our impact/i })).toHaveAttribute('href', '#impact');
    expect(screen.queryByRole('button', { name: /Subscribe to our newsletter/i })).not.toBeInTheDocument();
    expect(document.getElementById('impact')).toBeInTheDocument();
  });

  it('moves between slides and hides inactive slides from assistive technology', () => {
    const { slides } = renderHome();

    expect(slides()).toHaveLength(5);
    expect(slides()[0]).not.toHaveAttribute('aria-hidden');
    expect(slides()[1]).toHaveAttribute('aria-hidden', 'true');
    expect(slides()[1]).toHaveAttribute('inert');

    fireEvent.click(screen.getByRole('button', { name: 'Next story' }));

    expect(screen.getByText('2 of 5')).toBeInTheDocument();
    expect(slides()[0]).toHaveAttribute('aria-hidden', 'true');
    expect(slides()[1]).not.toHaveAttribute('aria-hidden');
  });

  it('supports arrow-key navigation and respects the ends of the carousel', () => {
    const { slides } = renderHome();
    const prev = screen.getByRole('button', { name: 'Previous story' });
    const next = screen.getByRole('button', { name: 'Next story' });

    expect(prev).toBeDisabled();
    expect(next).toBeEnabled();

    fireEvent.keyDown(slides()[0], { key: 'ArrowRight' });
    expect(screen.getByText('2 of 5')).toBeInTheDocument();

    fireEvent.keyDown(slides()[1], { key: 'ArrowLeft' });
    expect(screen.getByText('1 of 5')).toBeInTheDocument();

    for (let i = 0; i < 4; i += 1) fireEvent.click(next);
    expect(screen.getByText('5 of 5')).toBeInTheDocument();
    expect(next).toBeDisabled();
    expect(prev).toBeEnabled();
  });
});
