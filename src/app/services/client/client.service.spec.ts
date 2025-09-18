import { TestBed } from '@angular/core/testing';

import { ClientService } from './client.service';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { environment } from '../../../environments/environment.local';
import { mockClient } from '../../mocks/client.mock';

describe('ClientService', () => {
  let service: ClientService;
  let httpTesting: HttpTestingController;
  

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ClientService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call the API with the correct parameters', (done) => {
    const clientId = '123';

    service.getClientById(clientId).subscribe((data) => {
      expect(data).toEqual(mockClient);
      done();
    });

    const req = httpTesting.expectOne(
      (request) => request.url === `${environment.apiUrl}/client/${clientId}`
    );
    expect(req.request.method).toBe('GET');

    req.flush(mockClient);
  });

  it('should create a client', (done) => {
    
    service.createClient(mockClient).subscribe((data) => {
      expect(data).toEqual(mockClient);
      done();
    });

    const req = httpTesting.expectOne(
      (request) => request.url === `${environment.apiUrl}/client`
    );
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockClient);

    req.flush(mockClient);
  });

  it('should update a client', (done) => {
    service.updateClient(mockClient).subscribe((data) => {
      expect(data).toEqual(mockClient);
      done();
    });

    const req = httpTesting.expectOne(
      (request) =>
        request.url === `${environment.apiUrl}/client/${mockClient.id}`
    );
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockClient);

    req.flush(mockClient);
  });

  it('should delete a client', (done) => {
    const clientId = '123';

    service.deleteClient(clientId).subscribe((data) => {
      expect(data).toEqual({});
      done();
    });

    const req = httpTesting.expectOne(
      (request) => request.url === `${environment.apiUrl}/client/${clientId}`
    );
    expect(req.request.method).toBe('DELETE');

    req.flush({});
  });
});
