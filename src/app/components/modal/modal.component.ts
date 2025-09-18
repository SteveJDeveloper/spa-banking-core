
import { Component, EventEmitter, Output } from '@angular/core';


@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.scss'
})
export class ModalComponent {
  @Output() confirmDelete = new EventEmitter<void>();
  @Output() cancelDelete = new EventEmitter<void>();
  @Output() closeModal = new EventEmitter<void>();

  confirm() {
    this.confirmDelete.emit();
    this.close();
  }

  cancel() {
    this.cancelDelete.emit();
    this.close();
  }

  close() {
    this.closeModal.emit();
  }
}
