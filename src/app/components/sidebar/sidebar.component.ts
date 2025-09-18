import { Component, HostBinding } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ROUTES_ITEMS } from '../../const/routes.const';
import { Route } from '../../interfaces/route.interface';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @HostBinding('className') componentClass: string = "";

  sidebarItems: Route[] = ROUTES_ITEMS;
  expanded: boolean = true;

  toggle(): void {
    this.expanded = !this.expanded;
    if(this.expanded) { 
      this.componentClass = "unexpanded";
    } else {
      this.componentClass = ""; 
    }
  }
}
