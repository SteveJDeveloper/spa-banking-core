import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.local';
import { Client } from '../../interfaces/client.interface';

@Injectable({
  providedIn: 'root',
})
export class ClientService {
  private readonly _http = inject(HttpClient);
  private readonly _apiUrl = environment.apiUrl + '/client';

  getClients() {
    return this._http.get<Client[]>(this._apiUrl);
  }

  getClientById(id: string) {
    return this._http.get<Client>(`${this._apiUrl}/${id}`);
  }

  createClient(client: Client) {
    return this._http.post<Client>(this._apiUrl, client);
  }

  updateClient(client: Client) {
    return this._http.put<Client>(`${this._apiUrl}/${client.id}`, client);
  }

  deleteClient(id: string) {
    return this._http.delete(`${this._apiUrl}/${id}`);
  }
}
