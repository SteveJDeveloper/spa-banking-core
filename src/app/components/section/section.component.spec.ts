import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SectionComponent } from './section.component';

describe('SectionComponent', () => {
  let component: SectionComponent;
  let fixture: ComponentFixture<SectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit the input value when changeSearchTerm is called', () => {
    const testValue = 'busqueda';
    const event = { target: { value: testValue } } as unknown as Event;
    jest.spyOn(component.search, 'emit');

    component.changeSearchTerm(event);

    expect(component.search.emit).toHaveBeenCalledWith(testValue);
  });
});
