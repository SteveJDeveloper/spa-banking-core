import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-section',
  standalone: true,
  imports: [],
  templateUrl: './section.component.html',
  styleUrl: './section.component.scss'
})
export class SectionComponent {
  @Input() title: string = '';
  @Input() description: string = '';
  @Input() showActions: boolean = true;
  @Output() search = new EventEmitter<string>();
  @Output() create = new EventEmitter<void>();

  changeSearchTerm(event: Event) {
    const input = event.target as HTMLInputElement;
    this.search.emit(input.value);
  }
}
