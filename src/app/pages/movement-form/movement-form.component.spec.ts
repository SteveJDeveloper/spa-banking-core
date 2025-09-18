import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovementFormComponent } from './movement-form.component';
import { provideHttpClient } from '@angular/common/http';
import { mockClient } from '../../mocks/client.mock';
import { of, throwError } from 'rxjs';
import { mockAccount } from '../../mocks/account.mock';
import { mockMovement } from '../../mocks/movement.mock';

describe('MovementFormComponent', () => {
  let component: MovementFormComponent;
  let fixture: ComponentFixture<MovementFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovementFormComponent],
      providers: [provideHttpClient()],
    }).compileComponents();

    fixture = TestBed.createComponent(MovementFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debería crear el formulario correctamente', () => {
    expect(component.form).toBeDefined();
    expect(component.form.valid).toBe(false);
  });

  it('debería marcar errores si el formulario está vacío y se intenta enviar', () => {
    jest.spyOn(component['_toastService'], 'show');
    component.onSubmit();
    expect(component.form.touched).toBe(true);
    expect(component['_toastService'].show).toHaveBeenCalledWith(
      'error',
      'Error',
      expect.stringContaining('Por favor, complete todos los campos')
    );
  });

  it('debería mostrar error si el servicio falla', () => {
    component.isEditMode = false;
    component.form.patchValue({ ...mockMovement, clientId: 1 });

    jest
      .spyOn(component['_movementService'], 'createMovement')
      .mockReturnValue(throwError(() => ({ error: { msg: 'Error' } })));
    jest.spyOn(component['_toastService'], 'show');
    component.onSubmit();
    expect(component['_toastService'].show).toHaveBeenCalledWith(
      'error',
      'Error',
      expect.any(String)
    );
  });

  it('debería cargar clientes correctamente', () => {
    jest
      .spyOn(component['_clientService'], 'getClients')
      .mockReturnValue(of([mockClient]));
    component['clients'] = [];
    component['_loadClients']();
    expect(component.clients).toEqual([mockClient]);
  });

  it('debería cargar cuentas por cliente correctamente', () => {
    const mockReceivedAccount = {
      ...mockAccount,
      balance: mockAccount.balance.toLocaleString('es-EC', {
        style: 'currency',
        currency: 'USD',
      }),
    };
    jest
      .spyOn(component['_accountService'], 'getAccountsByClientId')
      .mockReturnValue(of([mockReceivedAccount]));
    component['accounts'] = [];
    component['_loadAccountsByClientId']('1');
    expect(component.accounts).toEqual([mockReceivedAccount]);
  });

  it('debería mostrar mensaje de error personalizado en getError', () => {
    component.form.get('clientId')?.setValue('');
    component.form.get('clientId')?.markAsTouched();
    expect(component.getError('clientId')).toBe('Este campo es obligatorio.');
  });
});
