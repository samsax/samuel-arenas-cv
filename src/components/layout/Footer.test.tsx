// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { Footer } from './Footer';

afterEach(cleanup);

describe('Footer', () => {
  it('shows the last updated date in English', () => {
    render(<Footer locale="en" />);
    expect(screen.getByText('Last updated: Dec 2026')).toBeTruthy();
  });

  it('shows the last updated date in Spanish', () => {
    render(<Footer locale="es" />);
    expect(screen.getByText('Última actualización: dic de 2026')).toBeTruthy();
  });
});
