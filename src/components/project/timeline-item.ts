import { Component, input } from '@angular/core';
import type { TimelineEntry } from '../../timeline-data';

@Component({
    selector: 'article[appTimelineEntry]',
    templateUrl: './timeline-item.html',
})
export class TimelineItem {
    readonly entry = input.required<TimelineEntry>();
}
