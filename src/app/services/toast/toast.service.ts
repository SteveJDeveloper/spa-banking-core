import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { ToastData, ToastType } from '../../interfaces/toast.interface';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private toastSubject = new Subject<ToastData>();

  show(type: ToastType, title: string, content: string) {
    this.toastSubject.next({ type, title, content });
  }

  getToast(): Observable<ToastData> {
    return this.toastSubject.asObservable();
  }
}
