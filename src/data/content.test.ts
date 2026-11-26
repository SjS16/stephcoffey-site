import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import {
  siteProjects,
  earlyProjects,
  navLinks,
  sidebarInfo,
  languages,
} from './content';

const publicDir = join(process.cwd(), 'public');
const allProjects = [...siteProjects, ...earlyProjects];

describe('content integrity', () => {
  it('every project image exists in public/', () => {
    for (const project of allProjects) {
      if (project.image) {
        expect(
          existsSync(join(publicDir, project.image)),
          `${project.title} image ${project.image}`,
        ).toBe(true);
      }
    }
  });

  it('the site chrome files exist in public/', () => {
    const files = [
      'profile.jpg',
      'about.jpg',
      'library-mobile.png',
      'library-screenshot.png',
      'favicon.png',
      'Steph_Coffey_Resume.pdf',
    ];
    for (const file of files) {
      expect(existsSync(join(publicDir, file)), file).toBe(true);
    }
  });

  it('every project link has a label', () => {
    for (const project of allProjects) {
      if (project.linkHref) {
        expect(project.linkLabel, project.title).toBeTruthy();
      }
    }
  });

  it('nav links are internal routes', () => {
    for (const link of navLinks) {
      expect(link.href.startsWith('/')).toBe(true);
    }
  });

  it('the sidebar LinkedIn link points at a real profile path', () => {
    const linkedIn = sidebarInfo.find((item) => item.label === 'LinkedIn');
    expect(linkedIn?.href).toContain('linkedin.com/in/');
  });

  it('language percentages are sane', () => {
    const total = languages.reduce((sum, lang) => sum + lang.percent, 0);
    expect(total).toBeGreaterThan(90);
    expect(total).toBeLessThanOrEqual(100);
    for (const lang of languages) {
      expect(lang.percent).toBeGreaterThan(0);
    }
  });
});
