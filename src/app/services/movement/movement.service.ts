import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.local';
import { Movement } from '../../interfaces/movement.interface';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MovementService {
  private readonly _http = inject(HttpClient);
  private readonly _apiUrl = environment.apiUrl + '/movement';

  getMovements() {
    return this._http.get<Movement[]>(this._apiUrl).pipe(
      this._transformMovements()
    );
  }

  getMovementsByAccountId(accountId: string) {
    return this._http.get<Movement[]>(`${this._apiUrl}/account/${accountId}`).pipe(
      this._transformMovements()
    );
  }

  getMovementById(id: string) {
    return this._http.get<Movement>(`${this._apiUrl}/${id}`);
  }

  createMovement(movement: Partial<Movement>) {
    return this._http.post<Movement>(this._apiUrl, movement);
  }

  updateMovement(movement: Partial<Movement>) {
    return this._http.put<Movement>(`${this._apiUrl}/${movement.id}`, movement);
  }

  deleteMovement(id: string) {
    return this._http.delete<void>(`${this._apiUrl}/${id}`);
  }

  private _transformMovements() {
  return map((movements: Movement[]) =>
    movements.map(movement => {
      const dateObj = new Date(movement.date);
      const dateStr = dateObj.toLocaleDateString('es-EC');
      const timeStr = dateObj.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      return {
        ...movement,
        date: `${dateStr} ${timeStr}`,
        value: movement.value.toLocaleString('es-EC', { style: 'currency', currency: 'USD' }),
        balance: movement.balance.toLocaleString('es-EC', { style: 'currency', currency: 'USD' })
      };
    })
  );
}
}