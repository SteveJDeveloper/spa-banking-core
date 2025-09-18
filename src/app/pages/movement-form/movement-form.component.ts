import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MovementService } from '../../services/movement/movement.service';
import { ClientService } from '../../services/client/client.service';
import { AccountService } from '../../services/account/account.service';
import { Router } from '@angular/router';
import { ToastService } from '../../services/toast/toast.service';
import { Client } from '../../interfaces/client.interface';
import { Account } from '../../interfaces/account.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movement-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './movement-form.component.html',
  styleUrl: './movement-form.component.scss',
})
export class MovementFormComponent {
  private readonly _fb = inject(FormBuilder);
  private readonly _movementService = inject(MovementService);
  private readonly _clientService = inject(ClientService);
  private readonly _accountService = inject(AccountService);
  private readonly _router = inject(Router);
  private readonly _toastService = inject(ToastService);

  title: string = '';
  form!: FormGroup;
  movementId: string = '';
  isEditMode = false;

  clients: Client[] = [];
  accounts: Account[] = [];

  movementTypes = [
    { value: 'CREDITO', label: 'Crédito' },
    { value: 'DEBITO', label: 'Débito' },
  ];

  constructor() {
    this._buildForm();
    this._checkEditMode();
    this.isEditMode ? null : this._loadClients();
    this.isEditMode ? null : this._trackClientIdChange();
  }

  onSubmit() {
    if (this.form.valid) {
      if (this.isEditMode) {
        this._movementService
          .updateMovement({ ...this.form.value, id: this.movementId })
          .subscribe({
            next: this._nextHandler.bind(this),
            error: this._errorHandler.bind(this),
          });
      } else {
        this._movementService
          .createMovement(this.form.value)
          .subscribe({
            next: this._nextHandler.bind(this),
            error: this._errorHandler.bind(this),
          });
      }
    }else {
      this.form.markAllAsTouched();
      this._toastService.show(
        'error',
        'Error',
        'Por favor, complete todos los campos obligatorios correctamente.'
      );
    }
  }

  getError(controlName: string): string | null {
    const control = this.form.get(controlName);
    if (!control || !control.touched || control.valid) return null;
    if (control.errors?.['required']) return 'Este campo es obligatorio.';
    if (control.errors?.['maxlength'])
      return `Máximo ${control.errors['maxlength'].requiredLength} caracteres.`;
    if (control.errors?.['min']) {
      switch (controlName) {
        case 'accountNumber':
          return 'El número de cuenta debe ser positivo.';
        case 'clientId':
          return 'El id del cliente debe ser positivo.';
        case 'value':
          return 'El valor debe ser mayor a cero.';
        default:
          return `El valor debe ser mayor o igual a ${control.errors['min'].min}.`;
      }
    }
    return 'Valor inválido.';
  }

  private _checkEditMode() {
    const id = this._router.getCurrentNavigation()?.extras.state?.['id'];
    if (id) {
      this.movementId = id;
      this.isEditMode = !!this.movementId;
    }
    if (this.isEditMode) {
      this.title = 'Edición de Movimiento';
      this._movementService
        .getMovementById(this.movementId)
        .subscribe((movement) => {
          this.form.patchValue(movement);
          this._loadClient();
        });
    } else {
      this.title = 'Creación de Movimiento';
    }
  }

  private _nextHandler() {
    this._toastService.show(
      this.isEditMode ? 'info' : 'success',
      'Operación exitosa',
      this.isEditMode
        ? 'Movimiento actualizado correctamente'
        : 'Movimiento creado correctamente'
    );
    this._router.navigate(['/movements']);
  }

  private _errorHandler(error: any) {
    const err = error?.error || error;
    let content = '';
    if (err && typeof err === 'object') {
      content = Object.values(err)
        .map((v) =>
          typeof v === 'string'
            ? v
            : Array.isArray(v)
            ? v.join(' ')
            : JSON.stringify(v)
        )
        .join(' | ');
    } else {
      content = 'Ocurrió un error inesperado.';
    }
    this._toastService.show('error', 'Error', content);
  }

  private _loadClients() {
    this._clientService.getClients().subscribe({
      next: (clients) => {
        this.clients = clients;
      },
    });
  }

  private _loadAccountsByClientId(clientId: string) {
    this._accountService.getAccountsByClientId(clientId).subscribe({
      next: (accounts) => {
        this.accounts = accounts;
      },
    });
  }

  private _loadClient() {
    this._accountService.getAccountByAccountNumber(this.form.get('accountNumber')?.value).subscribe({
      next: (account) => {
        // set clientId based on account
        this.form.get('clientId')?.setValue(account.name);
      },
    });
  }

  private _trackClientIdChange() {
    this.form.get('clientId')?.valueChanges.subscribe((clientId) => {
      this._loadAccountsByClientId(clientId);
    });
  }

  private _buildForm() {
    this.form = this._fb.group({
      clientId: ['', [Validators.required, Validators.min(1)]],
      accountNumber: ['', [Validators.required, Validators.min(1)]],
      movementType: ['', Validators.required],
      value: [0, [Validators.required, Validators.min(0.01)]],
    });
  }
}
