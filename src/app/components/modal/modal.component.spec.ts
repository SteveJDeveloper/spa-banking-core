import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalComponent } from './modal.component';

describe('ModalComponent', () => {
  let component: ModalComponent;
  let fixture: ComponentFixture<ModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit confirmDelete event on confirm', () => {
    jest.spyOn(component.confirmDelete, 'emit');
    jest.spyOn(component.closeModal, 'emit');
    component.confirm();
    expect(component.confirmDelete.emit).toHaveBeenCalled();
    expect(component.closeModal.emit).toHaveBeenCalled();
  });

  it('should emit cancelDelete event on cancel', () => {
    jest.spyOn(component.cancelDelete, 'emit');
    jest.spyOn(component.closeModal, 'emit');
    component.cancel();
    expect(component.cancelDelete.emit).toHaveBeenCalled();
    expect(component.closeModal.emit).toHaveBeenCalled();
  });

  it('should emit closeModal event on close', () => {
    jest.spyOn(component.closeModal, 'emit');
    component.close();
    expect(component.closeModal.emit).toHaveBeenCalled();
  });
});
