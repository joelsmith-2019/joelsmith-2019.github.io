import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { AboutSection } from './components/about/about-section';
import { ContactSection } from './components/contact/contact-section';
import { SiteFooter } from './components/footer/site-footer';
import { Hero } from './components/home/hero';
import { Navigation } from './components/navbar/navigation';
import { timelines } from './components/timeline/timeline-data';
import { TimelineSection } from './components/timeline/timeline-section';

@Component({
    selector: 'app-root',
    imports: [Navigation, Hero, AboutSection, TimelineSection, ContactSection, SiteFooter],
    templateUrl: './app.html',
    styleUrl: './app.scss',
})
export class App {
    protected readonly timelines = timelines;
    private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');

    constructor() {
        const destroyRef = inject(DestroyRef);
        afterNextRender(() => {
            const main = this.main().nativeElement;
            const target = document.getElementById(window.location.hash.slice(1));
            if (target && main.contains(target)) target.scrollIntoView({ behavior: 'instant' });
            if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

            const observer = new IntersectionObserver(entries => {
                for (const entry of entries) {
                    if (entry.isIntersecting && entry.intersectionRatio >= 0.08) {
                        entry.target.classList.add('arrived');
                        observer.unobserve(entry.target);
                    }
                }
            }, { threshold: 0.08 });
            main.querySelectorAll('[data-reveal]').forEach(node => observer.observe(node));
            destroyRef.onDestroy(() => observer.disconnect());
        });
    }
}
