import { TestBed } from '@angular/core/testing';

import { AccountService } from './account.service';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { mockAccount } from '../../mocks/account.mock';
import { environment } from '../../../environments/environment.local';

describe('AccountService', () => {
  let service: AccountService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AccountService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get accounts', (done) => {
    const mockReceivedAccount = {...mockAccount, balance: mockAccount.balance.toLocaleString('es-EC', { style: 'currency', currency: 'USD' })};
    service.getAccounts().subscribe((accounts) => {
      expect(accounts).toEqual([mockReceivedAccount]);
      done();
    });

    const req = httpTesting.expectOne((request) => request.url === `${environment.apiUrl}/account`);
    expect(req.request.method).toBe('GET');

    req.flush([mockAccount]);
  });

  it('should get account by id', (done) => {
    const accountId = '1';
    service.getAccountById(accountId).subscribe((account) => {
      expect(account).toEqual(mockAccount);
      done();
    });

    const req = httpTesting.expectOne((request) => request.url === `${environment.apiUrl}/account/${accountId}`);
    expect(req.request.method).toBe('GET');
    req.flush(mockAccount);
  });

  it('should create an account', (done) => {
    service.createAccount(mockAccount).subscribe((account) => {
      expect(account).toEqual(mockAccount);
      done();
    });
    const req = httpTesting.expectOne((request) => request.url === `${environment.apiUrl}/account`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockAccount);
    req.flush(mockAccount);
  });

  it('should update an account', (done) => {
    service.updateAccount(mockAccount).subscribe((account) => {
      expect(account).toEqual(mockAccount);
      done();
    });
    const req = httpTesting.expectOne((request) => request.url === `${environment.apiUrl}/account/${mockAccount.id}`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockAccount);
    req.flush(mockAccount);
  });

  it('should delete an account', (done) => {
    const accountId = '1';
    service.deleteAccount(accountId).subscribe(() => {
      done();
    });
    const req = httpTesting.expectOne((request) => request.url === `${environment.apiUrl}/account/${accountId}`);
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });

  it('should get accounts by client id', (done) => {
    const clientId = '1';
    const mockReceivedAccount = {...mockAccount, balance: mockAccount.balance.toLocaleString('es-EC', { style: 'currency', currency: 'USD' })};
    service.getAccountsByClientId(clientId).subscribe((accounts) => {
      expect(accounts).toEqual([mockReceivedAccount]);
      done();
    }); 
    const req = httpTesting.expectOne((request) => request.url === `${environment.apiUrl}/account/client/${clientId}`);
    expect(req.request.method).toBe('GET');
    req.flush([mockAccount]);
  });

  it('should get account by account number', (done) => {
    const accountNumber = 1234567890;
    service.getAccountByAccountNumber(accountNumber).subscribe((account) => {
      expect(account).toEqual(mockAccount);
      done();
    });

    const req = httpTesting.expectOne((request) => request.url === `${environment.apiUrl}/account/number/${accountNumber}`);
    expect(req.request.method).toBe('GET');
    
    req.flush(mockAccount);
  });
});
