import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToastComponent } from './toast.component';

describe('ToastComponent', () => {
  let component: ToastComponent;
  let fixture: ComponentFixture<ToastComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToastComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ToastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    jest.useFakeTimers();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show success toast', () => {
    component.show('success', 'Success', 'Operation successful');
    expect(component.title).toEqual('Success');
    expect(component.content).toEqual('Operation successful');
    expect(component.type).toEqual('success');
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('debería mostrar el toast y ocultarlo después de 5 segundos', () => {
    component.show('success', 'Título', 'Contenido');

    expect(component.visible).toBe(true);
    expect(component.title).toBe('Título');
    expect(component.content).toBe('Contenido');

    jest.advanceTimersByTime(5000);

    expect(component.visible).toBe(false);
  });
});
