import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

function renderAt(path: string) {
  window.history.pushState({}, '', path);
  return render(<App />);
}

describe('routes', () => {
  it('home shows the hero headline and the contact section', () => {
    renderAt('/');
    expect(
      screen.getByRole('heading', { name: /I build platforms/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Get in Touch/i }),
    ).toBeInTheDocument();
  });

  it('home offers the resume download', () => {
    renderAt('/');
    const links = screen.getAllByRole('link', { name: /resume/i });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute('href', '/Steph_Coffey_Resume.pdf');
    }
  });

  it('about shows experience and beyond work', () => {
    renderAt('/about');
    expect(
      screen.getByRole('heading', { name: /Beyond Work/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/fostered dogs/i)).toBeInTheDocument();
  });

  it('projects shows current and earlier projects', () => {
    renderAt('/projects');
    expect(
      screen.getByRole('heading', { name: /^Projects$/ }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /Earlier Projects/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'The Library' }),
    ).toBeInTheDocument();
  });

  it('an unknown route shows the not found page', () => {
    renderAt('/no-such-page');
    expect(
      screen.getByRole('heading', { name: /Page Not Found/i }),
    ).toBeInTheDocument();
  });

  it('the sidebar nav links point at the real routes', () => {
    renderAt('/');
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute(
      'href',
      '/about',
    );
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'href',
      '/projects',
    );
  });
});
