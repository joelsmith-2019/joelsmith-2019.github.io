import { Component, input } from '@angular/core';
import type { TimelineEntry } from './timeline-data';

@Component({
    selector: 'article[appTimelineEntry]',
    templateUrl: './timeline-item.html',
    styleUrl: './timeline-item.scss',
})
export class TimelineItem {
    readonly entry = input.required<TimelineEntry>();
}
