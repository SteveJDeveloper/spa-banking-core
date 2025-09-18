import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastType } from '../../interfaces/toast.interface';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.scss'
})
export class ToastComponent {
  @Input() type: ToastType = 'info';
  @Input() title: string = '';
  @Input() content: string = '';
  visible = false;

  show(type: ToastType, title: string, content: string) {
    this.type = type;
    this.title = title;
    this.content = content;
    this.visible = true;
    setTimeout(() => this.visible = false, 5000);
  }
}
