import { TestBed } from '@angular/core/testing';

import { MovementService } from './movement.service';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { mockMovement } from '../../mocks/movement.mock';
import { environment } from '../../../environments/environment.local';

describe('MovementService', () => {
  let service: MovementService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(MovementService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call the API with the correct parameters', (done) => {
    const mockMovementFinal = getFormattedMockMovement(mockMovement);
    service.getMovements().subscribe((data) => {
      expect(data).toEqual([mockMovementFinal]);
      done();
    });

    const req = httpTesting.expectOne(
      (request) => request.url === `${environment.apiUrl}/movement`
    );
    expect(req.request.method).toBe('GET');

    req.flush([mockMovement]);
  });

  it('should call the API with the correct parameters', (done) => {
    const accountId = '123';
    const mockMovementFinal = getFormattedMockMovement(mockMovement);
    service.getMovementsByAccountId(accountId).subscribe((data) => {
      expect(data).toEqual([mockMovementFinal]);
      done();
    });

    const req = httpTesting.expectOne(
      (request) => request.url === `${environment.apiUrl}/movement/account/${accountId}`
    );
    expect(req.request.method).toBe('GET');

    req.flush([mockMovement]);
  });

  it('should call the API with the correct parameters', (done) => {
    const movementId = '123';
    service.getMovementById(movementId).subscribe((data) => {
      expect(data).toEqual(mockMovement);
      done();
    });

    const req = httpTesting.expectOne(
      (request) => request.url === `${environment.apiUrl}/movement/${movementId}`
    );
    expect(req.request.method).toBe('GET');

    req.flush(mockMovement);
  });

  it('should create a movement', (done) => {
    service.createMovement(mockMovement).subscribe((data) => {
      expect(data).toEqual(mockMovement);
      done();
    });
    const req = httpTesting.expectOne(
      (request) => request.url === `${environment.apiUrl}/movement`
    );
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(mockMovement);
    req.flush(mockMovement);
  });

  it('should update a movement', (done) => {
    service.updateMovement(mockMovement).subscribe((data) => {
      expect(data).toEqual(mockMovement);
      done();
    });
    const req = httpTesting.expectOne(
      (request) => request.url === `${environment.apiUrl}/movement/${mockMovement.id}`
    );

    expect(req.request.method).toBe('PUT');

    req.flush(mockMovement);
  });

  it('should call the API with the correct parameters', (done) => {
    const movementId = '123';
    service.deleteMovement(movementId).subscribe(() => {
      done();
    });

    const req = httpTesting.expectOne(
      (request) => request.url === `${environment.apiUrl}/movement/${movementId}`
    );
    expect(req.request.method).toBe('DELETE');

    req.flush(mockMovement);
  });

  function getFormattedMockMovement(mockMovement: any): any {
    const dateObj = new Date(mockMovement.date);
    const dateStr = dateObj.toLocaleDateString('es-EC');
    const timeStr = dateObj.toLocaleTimeString('es-EC', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const value = Number(mockMovement.value).toLocaleString('es-EC', { style: 'currency', currency: 'USD' });
    const balance = Number(mockMovement.balance).toLocaleString('es-EC', { style: 'currency', currency: 'USD' });
    return { ...mockMovement, date: `${dateStr} ${timeStr}`, value, balance };
  }
});
