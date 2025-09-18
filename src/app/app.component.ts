import { Component } from '@angular/core';
import { DashboardComponent } from './layouts/dashboard/dashboard.component';
import { RouterModule } from "@angular/router";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DashboardComponent, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
}
