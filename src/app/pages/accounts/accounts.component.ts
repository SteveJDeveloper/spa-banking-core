import { Component, inject } from '@angular/core';
import { AccountService } from '../../services/account/account.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Account } from '../../interfaces/account.interface';
import { SectionComponent } from '../../components/section/section.component';
import { TableComponent } from '../../components/table/table.component';
import { ModalComponent } from '../../components/modal/modal.component';
import { TableColumn } from '../../interfaces/table.interface';
import { ToastService } from '../../services/toast/toast.service';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [SectionComponent, TableComponent, ModalComponent],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.scss',
})
export class AccountsComponent {
  private readonly _accountService = inject(AccountService);
  private readonly _router = inject(Router);
  private readonly _toastService = inject(ToastService);
  private readonly _activatedRoute = inject(ActivatedRoute);

  clientId: string = '';
  savedAccounts: Account[] = [];
  accounts: Account[] = [];
  columns: TableColumn[] = [
    { key: 'accountNumber', label: 'Número de Cuenta' },
    { key: 'accountType', label: 'Tipo de cuenta' },
    { key: 'name', label: 'Nombre Cliente' },
    { key: 'balance', label: 'Saldo Actual' }
  ];
  customActions = [
    {
      label: 'Ver movimientos',
      fn: (row: any) => {
        this._accountService.getAccountByAccountNumber(row.accountNumber).subscribe({
          next: (account) => {
            if(account) {
              this._router.navigate(['/accounts/movements', account.id]);
            }
          },
        });
      },
    },
    {
      label: 'Generar reporte',
      fn: (row: any) => {
        this._accountService.getAccountByAccountNumber(row.accountNumber).subscribe({
          next: (account) => {
            if(account) {
              this._router.navigate(['/reports', account.id]);
            }
          },
        });
      },
    }
  ];
  showDeleteModal = false;
  accountToDelete: string = '';
  
  constructor() {
    this._checkClientId();
  }

  searchContentByAccountNumber(accountNumber: string) {
    this.accounts =
      accountNumber !== ''
        ? this.savedAccounts.filter((account) =>
            String(account.accountNumber).includes(accountNumber)
          )
        : this.savedAccounts;
  }
  
  navigateToCreate() {
    this._router.navigate(['/accounts/create']);
  }

  navigateToEdit(id: string) {
    this._router.navigate(['/accounts/edit'], { state: { id: id } });
  }

  onDeleteAccount(id: string) {
    this.showDeleteModal = true;
    this.accountToDelete = id;
  }

  confirmDelete() {
    if (this.accountToDelete) {
      this._accountService.deleteAccount(this.accountToDelete).subscribe(() => {
        this._loadAccounts();
        this._toastService.show('warning', 'Eliminado', 'La cuenta fue eliminada');
      });
      this.accountToDelete = '';
    }
    this.showDeleteModal = false;
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.accountToDelete = '';
  }

  private _checkClientId() {
    const id = this._activatedRoute.snapshot.paramMap.get('id');
    if(id) {
      this.clientId = id;
      this._loadAccountsByClientId(this.clientId);
    }else{
      this._loadAccounts();
    }
  }

  private _loadAccounts() {
    this._accountService.getAccounts().subscribe({
      next: (data) => {
        this.accounts = data;
        this.savedAccounts = data;
      },
      error: () => {
        this._toastService.show('error', 'Error', 'Error al cargar las cuentas');
      },
    });
  }

  private _loadAccountsByClientId(clientId: string) {
    this._accountService.getAccountsByClientId(clientId).subscribe({
      next: (data) => {
        this.accounts = data;
        this.savedAccounts = data;
      },
      error: () => {
        this._toastService.show('error', 'Error', 'Error al cargar las cuentas');
      },
    });
  }
}
