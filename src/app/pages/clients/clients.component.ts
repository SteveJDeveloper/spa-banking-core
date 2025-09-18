import { Component, inject } from '@angular/core';
import { ClientService } from '../../services/client/client.service';
import { Client } from '../../interfaces/client.interface';
import { TableColumn } from '../../interfaces/table.interface';
import { Router } from '@angular/router';
import { ReportService } from '../../services/report/report.service';
import { SectionComponent } from '../../components/section/section.component';
import { TableComponent } from '../../components/table/table.component';
import { ToastService } from '../../services/toast/toast.service';
import { ModalComponent } from '../../components/modal/modal.component';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [SectionComponent, TableComponent, ModalComponent],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss',
})
export class ClientsComponent {
  private readonly _clientService = inject(ClientService);
  private readonly _router = inject(Router);
  private readonly _reportService = inject(ReportService);
  private readonly _toastService = inject(ToastService);
  
  savedClients: Client[] = [];
  clients: Client[] = [];
  columns: TableColumn[] = [
    { key: 'name', label: 'Nombre' },
    { key: 'gender', label: 'Género' },
    { key: 'age', label: 'Edad' },
    { key: 'identification', label: 'Identificación' },
    { key: 'address', label: 'Dirección' },
    { key: 'phone', label: 'Teléfono' },
  ];
  customActions = [
    {
      label: 'Ver cuentas',
      fn: (row: any) => {
        console.log('Navegando a cuentas del cliente con ID:', row.id);
        this._router.navigate(['/clients/accounts', row.id]);
      },
    },
    //{ label: 'Generar reporte', fn: (row: any) => this._generateReport(row) },
  ];

  showDeleteModal = false;
  clientToDelete: string = '';

  constructor() {
    this._loadClients();
  }

  navigateToCreate() {
    this._router.navigate(['/clients/create']);
  }

  navigateToEdit(id: string) {
    this._router.navigate(['/clients/edit'], { state: { id: id } });
  }

  onDeleteClient(id: string) {
    this.showDeleteModal = true;
    this.clientToDelete = id;
  }

  confirmDelete() {
    if (this.clientToDelete) {
      this._clientService.deleteClient(this.clientToDelete).subscribe(() => {
        this._loadClients();
        this._toastService.show('warning', 'Eliminado', 'El cliente fue eliminado');
      });
      this.clientToDelete = '';
    }
    this.showDeleteModal = false;
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.clientToDelete = '';
  }

  searchContentByName(name: string) {
    this.clients =
      name !== ''
        ? this.savedClients.filter((client) => client.name.includes(name))
        : this.savedClients;
  }

  private _generateReport(row: Client) {
    
  }

  private _loadClients() {
    this._clientService.getClients().subscribe({
      next: (data) => {
        this.clients = data;
        this.savedClients = data;
      },
      error: () => {
        this._toastService.show('error', 'Error', 'Error al cargar los clientes');
      },
    });
  }
}
