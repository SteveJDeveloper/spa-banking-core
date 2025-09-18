import { Component, inject } from '@angular/core';
import { SectionComponent } from "../../components/section/section.component";
import { ActivatedRoute, Router } from '@angular/router';
import { AccountService } from '../../services/account/account.service';
import { Account } from '../../interfaces/account.interface';
import { ToastService } from '../../services/toast/toast.service';
import { FormsModule } from '@angular/forms';
import { ReportService } from '../../services/report/report.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [SectionComponent, FormsModule],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.scss'
})
export class ReportsComponent {
  private readonly _activatedRoute = inject(ActivatedRoute);
  private readonly _accountService = inject(AccountService);
  private readonly _toastService = inject(ToastService);
  private readonly _reportService = inject(ReportService);
  
  accountId: string = '';
  account: Account | null = null;
  fromDate: string = '';
  toDate: string = ''

  constructor() {
    this._checkAccountId();
  }

  generateReport() {
    if(this._validateDates()) {
      const fromDateTime = this.fromDate + 'T00:00:00';
      const toDateTime = this.toDate + 'T23:59:59';
      this._reportService.generateReport(this.accountId, fromDateTime, toDateTime).subscribe({
        next: (data) => {
          const link = document.createElement('a');
          link.href = 'data:application/pdf;base64,' + data;
          link.download = `Reporte_${this.account?.name}_${this.account?.accountNumber}.pdf`;
          link.click();
        },
        error: () => this._toastService.show('error', 'Error', 'Error al generar el reporte')
      });
    }
  }

  private _checkAccountId() {
    const id = this._activatedRoute.snapshot.paramMap.get('id');
    if(id) {
      this.accountId = id;
      this._loadAccount();
    }
  }

  private _validateDates() {
    if(this.fromDate == "" || this.toDate == "") {
      this._toastService.show('error', 'Error', 'Por favor seleccione ambas fechas');
      return false;
    }
    const from = new Date(this.fromDate);
    const to = new Date(this.toDate);
    if (from > to) {
      this._toastService.show('error', 'Error', 'La fecha inicial debe ser menor que la fecha final');
      return false;
    }
    return true;
  }

  private _loadAccount() {
    this._accountService.getAccountById(this.accountId).subscribe({
      next: (account) => this.account = account,
      error: () => this._toastService.show('error', 'Error', 'Error al cargar la cuenta')
    });
  }
}
