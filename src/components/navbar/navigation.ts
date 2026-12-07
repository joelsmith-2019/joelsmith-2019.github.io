import { Component, ElementRef, signal, viewChild } from '@angular/core';

@Component({
    selector: 'header[appNavigation]',
    templateUrl: './navigation.html',
    styleUrl: './navigation.scss',
    host: { '(document:keydown.escape)': 'closeOnEscape()' },
})
export class Navigation {
    protected readonly links = ['About', 'Experience', 'Projects', 'Contact'];
    protected readonly open = signal(false);
    private readonly toggle = viewChild.required<ElementRef<HTMLButtonElement>>('toggle');

    protected closeOnEscape() {
        if (this.open()) {
            this.open.set(false);
            this.toggle().nativeElement.focus();
        }
    }
}
