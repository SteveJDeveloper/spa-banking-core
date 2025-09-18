import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
  FormGroup,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ClientService } from '../../services/client/client.service';
import { ToastService } from '../../services/toast/toast.service';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.scss',
})
export class ClientFormComponent {
  private readonly _fb = inject(FormBuilder);
  private readonly _clientService = inject(ClientService);
  private readonly _router = inject(Router);
  private readonly _toastService = inject(ToastService);

  generos = [
    { value: 'MASCULINO', label: 'Masculino' },
    { value: 'FEMENINO', label: 'Femenino' },
  ];

  title: string = '';
  form!: FormGroup;
  clientId: string = '';
  isEditMode = false;

  constructor() {
    this._buildForm();
    this._checkEditMode();
  }

  onSubmit() {
    if (this.form.valid) {
      if (this.isEditMode) {
        this._clientService
          .updateClient({ ...this.form.value, id: this.clientId })
          .subscribe({
            next: this._nextHandler.bind(this),
            error: this._errorHandler.bind(this),
          });
      } else {
        this._clientService
          .createClient(this.form.value)
          .subscribe({
            next: this._nextHandler.bind(this),
            error: this._errorHandler.bind(this),
          });
      }
    } else {
      this.form.markAllAsTouched();
      this._toastService.show(
        'error',
        'Formulario inválido',
        'Por favor, completa todos los campos'
      );
    }
  }

  getError(controlName: string): string | null {
    const control = this.form.get(controlName);
    if (!control || !control.touched || control.valid) return null;
    if (control.errors?.['required']) return 'Este campo es obligatorio.';
    if (control.errors?.['maxlength'])
      return `Máximo ${control.errors['maxlength'].requiredLength} caracteres.`;
    if (control.errors?.['min'])
      return `El valor debe ser mayor o igual a ${control.errors['min'].min}.`;
    if (control.errors?.['pattern']) {
      switch (controlName) {
        case 'identification':
        case 'phone':
          return 'Debe tener exactamente 10 dígitos numéricos.';
        case 'password':
          return 'La contraseña debe tener mínimo 10 caracteres, una mayúscula, una minúscula, un número y un carácter especial.';
        default:
          return 'Formato inválido.';
      }
    }
    return 'Valor inválido.';
  }

  private _checkEditMode() {
    const id = this._router.getCurrentNavigation()?.extras.state?.['id'];
    if (id) {
      this.clientId = id;
      this.isEditMode = !!this.clientId;
    }
    if (this.isEditMode) {
      this.title = 'Edición de Cliente existente';
      this._clientService.getClientById(this.clientId).subscribe((client) => {
        this.form.patchValue(client);
      });
    } else {
      this.title = 'Registro de cliente nuevo';
    }
  }

  private _nextHandler() {
    this._toastService.show(
      this.isEditMode ? 'info' : 'success',
      'Operación exitosa',
      this.isEditMode
        ? 'Cliente actualizado correctamente'
        : 'Cliente creado correctamente'
    );
    this._router.navigate(['/clients']);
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
      name: ['', [Validators.required, Validators.maxLength(100)]],
      gender: ['', Validators.required],
      age: [null, [Validators.required, Validators.min(1)]],
      identification: [
        '',
        [Validators.required, Validators.pattern(/^\d{10}$/)],
      ],
      address: ['', [Validators.required, Validators.maxLength(255)]],
      phone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
      password: [
        '',
        [
          Validators.required,
          Validators.pattern(
            /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[#!?@$%^&*-]).{10,}$/
          ),
        ],
      ],
      state: [true, Validators.required],
    });
  }
}
