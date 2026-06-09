import { Component, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppCommonModule } from '@modules/app-common/app-common.module';
import { HeaderComponent } from './components/header/header.component';
import { WeekViewTesterComponent } from './components/week-view-tester/week-view-tester.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AppCommonModule, HeaderComponent, WeekViewTesterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class AppComponent {
  title = 'Ids Ng tester';
  subHeader = '20.2.11';
}
