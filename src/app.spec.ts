import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './app';

describe('portfolio', () => {
    let fixture: ComponentFixture<App>;
    let page: HTMLElement;

    beforeEach(async () => {
        vi.stubGlobal('matchMedia', () => ({ matches: true }));
        fixture = TestBed.createComponent(App);
        await fixture.whenStable();
        page = fixture.nativeElement;
    });

    afterEach(() => {
        fixture.destroy();
        vi.unstubAllGlobals();
    });

    it('keeps navigation anchors in page order and skills on timeline entries', () => {
        const sectionElements = Array.from(page.querySelectorAll('main section'));
        const sections = sectionElements.map(section => section.id);
        expect(sections).toEqual(['home', 'about', 'experience', 'projects', 'contact']);
        for (const section of sectionElements) {
            expect(section.getAttribute('aria-labelledby')).toBe(section.querySelector('h1, h2')?.id);
        }
        const links = Array.from(page.querySelectorAll('nav a'), link => link.getAttribute('href'));
        expect(links).toEqual(sections.map(id => '#' + id));
        for (const link of page.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
            expect(page.querySelector(link.hash)?.getAttribute('tabindex')).toBe('-1');
        }
        expect(page.querySelector('#experience .skill')).toBeTruthy();
        expect(page.querySelector('#projects .skill')).toBeTruthy();
    });

    it('shows the May 2025 acquisition transition on alternating timeline entries', () => {
        const [ondo, strangelove] = Array.from(page.querySelectorAll<HTMLElement>('#experience article'));
        expect(ondo.querySelector('h3')?.textContent.trim()).toBe('Ondo Finance');
        expect(strangelove.querySelector('h3')?.textContent.trim()).toBe('Strangelove');
        const dates = (row: Element) => Array.from(row.querySelectorAll(':scope > .timeline-date > span:not(.date-rule)'), span => span.textContent);
        expect(dates(ondo)).toEqual(['May 2025', 'Present']);
        expect(dates(strangelove)).toEqual(['March 2024', 'May 2025']);
        expect([ondo.dataset.reveal, strangelove.dataset.reveal]).toEqual(['left', 'right']);
    });

    it('places the date range beside each experience and project card', () => {
        for (const card of page.querySelectorAll('.timeline-detail')) {
            expect(card.previousElementSibling?.classList.contains('timeline-date')).toBe(true);
        }
        const range = page.querySelector('#projects article:last-child > .timeline-date');
        expect(range?.textContent).toMatch(/July 2020\s*to\s*August 2021/);
    });

    it('closes the mobile navigation on Escape and returns focus to the toggle', async () => {
        const toggle = page.querySelector<HTMLButtonElement>('button[aria-controls="navigation"]')!;
        toggle.click();
        await fixture.whenStable();
        expect(toggle.getAttribute('aria-expanded')).toBe('true');
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
        await fixture.whenStable();
        expect(toggle.getAttribute('aria-expanded')).toBe('false');
        expect(document.activeElement).toBe(toggle);
    });
});
