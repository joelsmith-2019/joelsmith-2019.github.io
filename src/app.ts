import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { Navigation } from './components/navbar/navigation';
import { TimelineItem } from './components/project/timeline-item';
import { positions, projects } from './timeline-data';

@Component({
    selector: 'app-root',
    imports: [Navigation, TimelineItem],
    templateUrl: './app.html',
})
export class App {
    protected readonly timelines = [
        { id: 'experience', title: 'Experience', entries: positions },
        { id: 'projects', title: 'Projects', entries: projects },
    ];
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
