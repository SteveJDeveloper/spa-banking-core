import { Component, Input } from '@angular/core';
import { TableColumn, TableCustomAction } from '../../interfaces/table.interface';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: any[] = [];
  @Input() editFn: ((id: any) => void) | undefined;
  @Input() deleteFn: ((id: any) => void) | undefined;
  @Input() customActions: TableCustomAction[] = [];

  pageSize: number = 10;
  page: number = 1;
  openMenuIndex: number | null = null;

  get paginatedData() {
    const start = (this.page - 1) * this.pageSize;
    return this.data.slice(start, start + this.pageSize);
  }

  get totalPages() {
    return Math.ceil(this.data.length / this.pageSize);
  }

  getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((acc, part) => acc && acc[part], obj);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.page = page;
    }
  }

  toggleMenu(index: number) {
    this.openMenuIndex = this.openMenuIndex === index ? null : index;
  }

  closeMenu() {
    this.openMenuIndex = null;
  }

  onEdit(id: string) {
    this.editFn?.(id);
    this.closeMenu();
  }

  onDelete(id: string) {
    this.deleteFn?.(id);
    this.closeMenu();
  }
}
