import { TestBed } from '@angular/core/testing';
import { ReportService } from './report.service';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { environment } from '../../../environments/environment.local';

describe('ReportService', () => {
  let service: ReportService;
  let httpTesting: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ReportService);
    httpTesting = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTesting.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call the API with the correct parameters', (done) => {
    const mockData = 'mockedBase64String';

    const accountId = '123';
    const fromDate = '2025-01-01';
    const toDate = '2025-12-31';

    service.generateReport(accountId, fromDate, toDate).subscribe((data) => {
      expect(data).toEqual(mockData);
      done();
    });

    const req = httpTesting.expectOne(
      (request) => request.url === `${environment.apiUrl}/report/pdf`
    );
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('accountId')).toBe(accountId);
    expect(req.request.params.get('from')).toBe(fromDate);
    expect(req.request.params.get('to')).toBe(toDate);

    req.flush(mockData);
  });
});
