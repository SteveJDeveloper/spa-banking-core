import { Component, inject } from '@angular/core';
import { MovementService } from '../../services/movement/movement.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Movement } from '../../interfaces/movement.interface';
import { SectionComponent } from '../../components/section/section.component';
import { TableComponent } from '../../components/table/table.component';
import { TableColumn } from '../../interfaces/table.interface';
import { ToastService } from '../../services/toast/toast.service';
import { ModalComponent } from '../../components/modal/modal.component';

@Component({
  selector: 'app-movements',
  standalone: true,
  imports: [SectionComponent, TableComponent, ModalComponent],
  templateUrl: './movements.component.html',
  styleUrl: './movements.component.scss',
})
export class MovementsComponent {
  private readonly _movementService = inject(MovementService);
  private readonly _router = inject(Router);
  private readonly _toastService = inject(ToastService);
  private readonly _activatedRoute = inject(ActivatedRoute);

  savedMovements: Movement[] = [];
  movements: Movement[] = [];
  columns: TableColumn[] = [
    { key: 'date', label: 'Fecha' },
    { key: 'accountNumber', label: 'Número de Cuenta' },
    { key: 'movementType', label: 'Tipo' },
    { key: 'value', label: 'Valor' },
    { key: 'balance', label: 'Balance' },
  ];

  showDeleteModal = false;
  movementToDelete: string = '';

  constructor() {
    this._checkAccountId();
  }
  
  searchContentByAccountNumber(accountNumber: string) {
    this.movements =
      accountNumber !== ''
        ? this.savedMovements.filter((movement) =>
            String(movement.accountNumber).includes(accountNumber)
          )
        : this.savedMovements;
  }

  navigateToCreate() {
    this._router.navigate(['/movements/create']);
  }

  navigateToEdit(id: string) {
    this._router.navigate([`/movements/edit`], { state: { id: id } });
  }

  onDeleteMovement(id: string) {
    this.showDeleteModal = true;
    this.movementToDelete = id;
  }

  confirmDelete() {
    if (this.movementToDelete) {
      this._movementService.deleteMovement(this.movementToDelete).subscribe(() => {
        this._loadMovements();
        this._toastService.show('warning', 'Eliminado', 'El movimiento fue eliminado');
      });
      this.movementToDelete = '';
    }
    this.showDeleteModal = false;
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.movementToDelete = '';
  }

  private _checkAccountId() {
    const id = this._activatedRoute.snapshot.paramMap.get('id');
    if(id) {
      this._loadMovementsByAccountId(id);
    }else{
      this._loadMovements();
    }
  }

  private _loadMovements() {
    this._movementService.getMovements().subscribe({
      next: (data) => {
        this.savedMovements = data;
        this.movements = data;
      },
    });
  }

  private _loadMovementsByAccountId(accountId: string) {
    this._movementService.getMovementsByAccountId(accountId).subscribe({
      next: (data) => {
        this.savedMovements = data;
        this.movements = data;
      },
    }); 
  }
}
