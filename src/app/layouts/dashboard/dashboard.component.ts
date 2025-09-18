import { Component, inject, ViewChild } from '@angular/core';
import { HeaderComponent } from '../../components/header/header.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from '../../components/toast/toast.component';
import { Subscription } from 'rxjs';
import { ToastService } from '../../services/toast/toast.service';
import { ToastData } from '../../interfaces/toast.interface';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [HeaderComponent, SidebarComponent, RouterOutlet, ToastComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent { 
  @ViewChild('toast') toast!: ToastComponent;
  
  private readonly _toastService = inject(ToastService);
  private toastSub?: Subscription;

  ngOnInit() {
    this.toastSub = this._toastService.getToast().subscribe((data: ToastData) => {
      if (this.toast) {
        this.toast.show(data.type, data.title, data.content);
      }
    });
  }

  ngOnDestroy() {
    this.toastSub?.unsubscribe();
  }
}
