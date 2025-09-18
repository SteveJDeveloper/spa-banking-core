import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ClientService } from '../../services/client/client.service';
import { Client } from '../../interfaces/client.interface';
import { AccountService } from '../../services/account/account.service';
import { Router } from '@angular/router';
import { ToastService } from '../../services/toast/toast.service';

@Component({
  selector: 'app-account-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './account-form.component.html',
  styleUrl: './account-form.component.scss'
})
export class AccountFormComponent {
  private readonly _fb = inject(FormBuilder);
  private readonly _clientService = inject(ClientService);
  private readonly _accountService = inject(AccountService);
  private readonly _router = inject(Router);
  private readonly _toastService = inject(ToastService);

  title: string = '';
  form!: FormGroup;
  isEditMode = false;
  accountId: string = '';
  clients: Client[] = [];

  accountTypes = [
    { value: 'AHORROS', label: 'Ahorros' },
    { value: 'CORRIENTE', label: 'Corriente' }
  ];

  constructor() {
    this._buildForm();
    this._loadClients();
    this._checkEditMode();
  }

  onSubmit() {
    if (this.form.valid) {
      if (this.isEditMode) {
        this._accountService.updateAccount({ ...this.form.value, id: this.accountId }).subscribe({
          next: this._nextHandler.bind(this),
          error: this._errorHandler.bind(this),
        });
      } else {
        this._accountService.createAccount(this.form.value).subscribe({
          next: this._nextHandler.bind(this),
          error: this._errorHandler.bind(this),
        });
      }
    } else {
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
        case 'balance':
          return 'El balance inicial debe ser mayor o igual a cero.';
        default:
          return `El valor debe ser mayor o igual a ${control.errors['min'].min}.`;
      }
    }
    return 'Valor inválido.';
  }

  private _checkEditMode() {
    const id = this._router.getCurrentNavigation()?.extras.state?.['id'];
    if (id) {
      this.accountId = id;
      this.isEditMode = !!this.accountId;
    }
    if (this.isEditMode) {
      this.title = 'Edición de Cuenta';
      this._accountService.getAccountById(this.accountId).subscribe((account) => {
        this.form.patchValue(account);
      });
    } else {
      this.title = 'Creación de Nueva';
    }
  }

  private _nextHandler() {
    this._toastService.show(
      this.isEditMode ? 'info' : 'success',
      'Operación exitosa',
      this.isEditMode
        ? 'Cuenta actualizada correctamente'
        : 'Cuenta creada correctamente'
    );
    this._router.navigate(['/accounts']);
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

  private _buildForm() {
    this.form = this._fb.group({
      accountNumber: [null, [Validators.required, Validators.min(1)]],
      accountType: ['', Validators.required],
      balance: [0, [Validators.required, Validators.min(0)]],
      clientId: [null, [Validators.required, Validators.min(1)]],
      state: [true, Validators.required]
    });
  }

  private _loadClients() {
    this._clientService.getClients().subscribe({
      next: (clients) => {
        this.clients = clients;
      },
      error: () => {
        this._toastService.show('error', 'Error', 'No se pudieron cargar los clientes');
      }
    });
  }
}
