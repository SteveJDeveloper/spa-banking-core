import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.local';
import { Account } from '../../interfaces/account.interface';
import { map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private readonly _http = inject(HttpClient);
  private readonly _apiUrl = environment.apiUrl + '/account';

  getAccounts() {
    return this._http.get<Account[]>(this._apiUrl).pipe(
      this._transformAccounts()
    );
  }

  getAccountsByClientId(clientId: string) {
    return this._http.get<Account[]>(`${this._apiUrl}/client/${clientId}`).pipe(
      this._transformAccounts()
    );
  }

  getAccountByAccountNumber(accountNumber: number) {
    return this._http.get<Account>(`${this._apiUrl}/number/${accountNumber}`);
  }

  getAccountById(accountId: string) {
    return this._http.get<Account>(`${this._apiUrl}/${accountId}`);
  }

  createAccount(account: Account) {
    return this._http.post<Account>(this._apiUrl, account);
  }

  updateAccount(account: Account) {
    return this._http.put<Account>(`${this._apiUrl}/${account.id}`, account);
  }

  deleteAccount(accountId: string) {
    return this._http.delete<void>(`${this._apiUrl}/${accountId}`);
  }

  private _transformAccounts() {
    return map((accounts: Account[]) =>
      accounts.map(account => ({
        ...account,
        balance: account.balance.toLocaleString('es-EC', { style: 'currency', currency: 'USD' })
      }))
    );
  }
}
