import { describe, it, expect } from 'vitest';
import { render, screen, within, waitFor } from '@testing-library/react';
import { App } from '../App';

describe('Landing page', () => {
  it('renders all primary sections', () => {
    render(<App />);

    expect(screen.getByTestId('top-nav')).toBeInTheDocument();
    expect(screen.getByTestId('hero')).toBeInTheDocument();
    expect(screen.getByTestId('features')).toBeInTheDocument();
    // LiveDemo is lazy-loaded; the Suspense fallback shares the testid until loaded.
    expect(screen.getByTestId('live-demo')).toBeInTheDocument();
    expect(screen.getByTestId('footer')).toBeInTheDocument();
  });

  it('renders hero headline and install command', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { level: 1, name: /the rich text editor that.*just plugs in/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('npm i plug-and-play-editor')).toBeInTheDocument();
  });

  it('renders the features grid with all feature titles', () => {
    render(<App />);
    const features = screen.getByTestId('features');

    [
      'Rich Formatting',
      'Custom Tokens',
      'Live Preview',
      'CTA Builder',
      'Plugin Architecture',
      'Transform System',
      'Mentions',
      'Find & Replace',
    ].forEach((title) => {
      expect(within(features).getByText(title)).toBeInTheDocument();
    });
  });

  it('lazy-loads the live demo with PlayEditor and HTML output', async () => {
    render(<App />);

    // Wait for the lazy chunk + the editor's contentEditable + tab UI to mount.
    const presetTab = await screen.findByRole(
      'tab',
      { name: /email template/i },
      { timeout: 4000 },
    );
    expect(presetTab).toHaveAttribute('aria-selected', 'true');

    expect(screen.getByRole('tab', { name: /blog post/i })).toHaveAttribute(
      'aria-selected',
      'false',
    );

    await waitFor(() => {
      const output = screen.getByTestId('html-output');
      expect(output.textContent).toMatch(/<h2>/);
    });
  });

  it('exposes a skip-to-content link for keyboard users', () => {
    render(<App />);
    const skip = screen.getByRole('link', { name: /skip to main content/i });
    expect(skip).toHaveAttribute('href', '#main');
  });

  it('does not contain any emoji icons in section headings', () => {
    render(<App />);
    const all = document.body.textContent ?? '';
    expect(all).not.toMatch(/[\u{1F300}-\u{1FAFF}]/u);
  });
});
