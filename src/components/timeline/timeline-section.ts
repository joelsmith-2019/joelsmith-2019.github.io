import { Component, input } from '@angular/core';
import type { Timeline } from './timeline-data';
import { TimelineItem } from './timeline-item';

@Component({
    selector: 'section[appTimeline]',
    imports: [TimelineItem],
    templateUrl: './timeline-section.html',
    host: {
        '[id]': 'timeline().id',
        '[attr.aria-labelledby]': "timeline().id + '-title'",
    },
})
export class TimelineSection {
    readonly timeline = input.required<Timeline>({ alias: 'appTimeline' });
}
