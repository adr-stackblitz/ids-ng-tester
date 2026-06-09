import { AfterViewInit, Component, ViewChild, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SohoComponentsModule, SohoWeekViewComponent } from 'ids-enterprise-ng';

@Component({
  selector: 'app-week-view-tester',
  standalone: true,
  imports: [FormsModule, SohoComponentsModule],
  templateUrl: './week-view-tester.component.html',
  styleUrl: './week-view-tester.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class WeekViewTesterComponent implements AfterViewInit {
  @ViewChild(SohoWeekViewComponent) weekView!: SohoWeekViewComponent;

  currentDate = new Date(2026, 5, 8); // June 8, 2026
  jumpDate: string = '';
  viewMode: 'week' | 'work-week' = 'week';

  startDate = this.getWeekStart(this.currentDate);
  endDate = this.getEndDate(this.currentDate);
  startHour = 7;
  endHour = 19;

  events: SohoWeekViewEvent[] = [];
  eventTypes: SohoWeekViewEventType[] = [
    {
      id: 'team',
      label: 'Team',
      color: 'graphite' as SohoWeekViewColors,
      checked: true,
      translationKey: 'team',
    },
  ];

  private allEvents: SohoWeekViewEvent[] = [
    {
      id: '1',
      subject: 'CLM Activity: Weekly Wrap up',
      shortSubject: 'Weekly Wrap up',
      comments: '',
      starts: '2026-05-17T00:00:00.000',
      ends: '2027-05-18T23:59:59.999',
      type: 'team',
      isAllDay: true,
    },
    {
      id: '2',
      subject: 'All day event: Weekly catch up with CLM client',
      shortSubject: 'Weekly catch up',
      comments: '',
      starts: '2026-06-01T00:00:00.000',
      ends: '2026-06-30T23:59:59.999',
      type: 'team',
      isAllDay: true,
    },
    {
      id: '3',
      subject: 'Review and Guidelines',
      shortSubject: 'Review',
      comments: '',
      starts: '2026-06-04T00:00:00.000',
      ends: '2026-06-08T23:59:59.999',
      type: 'team',
      isAllDay: true,
    },
    {
      id: '4',
      subject: 'Client Demo Call',
      shortSubject: 'Client Demo',
      comments: '',
      starts: '2026-06-08T00:00:00.000',
      ends: '2026-06-12T23:59:59.999',
      type: 'team',
      isAllDay: true,
    },
  ];

  ngAfterViewInit(): void {
    this.fetchEventsForCurrentWeek();
  }

  onPrev(): void {
    this.currentDate = new Date(this.currentDate.getTime() - 7 * 86400000);
    this.navigateWeekView();
    this.fetchEventsForCurrentWeek();
  }

  onNext(): void {
    this.currentDate = new Date(this.currentDate.getTime() + 7 * 86400000);
    this.navigateWeekView();
    this.fetchEventsForCurrentWeek();
  }

  onToday(): void {
    this.currentDate = new Date(2026, 5, 8);
    this.navigateWeekView();
    this.fetchEventsForCurrentWeek();
  }

  onJumpToDate(): void {
    const parsed = new Date(this.jumpDate);
    if (!isNaN(parsed.getTime())) {
      this.currentDate = parsed;
      this.navigateWeekView();
      this.fetchEventsForCurrentWeek();
    }
  }

  onToggleView(): void {
    this.viewMode = this.viewMode === 'week' ? 'work-week' : 'week';
    this.navigateWeekView();
    this.fetchEventsForCurrentWeek();
  }

  onEventClick(event: SohoWeekViewClickEvent): void {
    console.log('Event clicked:', event);
  }

  private fetchEventsForCurrentWeek(): void {
    const start = this.startDate.getTime();
    const end = this.endDate.getTime();
    const delay = Math.floor(Math.random() * 1300) + 200;

    setTimeout(() => {
      this.events = this.allEvents.filter((e) => {
        const eStart = new Date(e.starts as string).getTime();
        const eEnd = new Date(e.ends as string).getTime();
        return eStart <= end && eEnd >= start;
      });
      this.refreshWeekViewEvents();
    }, delay);
  }

  private refreshWeekViewEvents(): void {
    const el = (this.weekView as any).jQueryElement;
    const plugin = el?.data('weekview');
    if (plugin) {
      plugin.settings.events = this.events;
      plugin.renderAllEvents?.();
    }
  }

  private navigateWeekView(): void {
    this.startDate = this.getWeekStart(this.currentDate);
    this.endDate = this.getEndDate(this.currentDate);

    const el = (this.weekView as any).jQueryElement;
    const plugin = el?.data('weekview');
    if (plugin?.showWeek) {
      plugin.showWeek(this.startDate, this.endDate);
    }
  }

  private getEndDate(date: Date): Date {
    return this.viewMode === 'week'
      ? this.getWeekEnd(date)
      : this.getWorkWeekEnd(date);
  }

  private getWeekStart(date: Date): Date {
    const d = new Date(date);
    const day = d.getDay();
    const diff = day === 0 ? 6 : day - 1;
    d.setDate(d.getDate() - diff);
    d.setHours(0, 0, 0, 0);
    return d;
  }

  private getWeekEnd(date: Date): Date {
    const start = this.getWeekStart(date);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    end.setHours(23, 59, 59, 999);
    return end;
  }

  private getWorkWeekEnd(date: Date): Date {
    const start = this.getWeekStart(date);
    const end = new Date(start);
    end.setDate(end.getDate() + 4);
    end.setHours(23, 59, 59, 999);
    return end;
  }
}
