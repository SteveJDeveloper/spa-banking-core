import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportsComponent } from './reports.component';
import { ActivatedRoute } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { mockAccount } from '../../mocks/account.mock';

describe('ReportsComponent', () => {
  let component: ReportsComponent;
  let fixture: ComponentFixture<ReportsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportsComponent],
      providers: [
        provideHttpClient(),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: (key: string) => {
                  if (key === 'id') return '123';
                  return null;
                },
              },
            },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ReportsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize accountId from route parameters', () => {
    expect(component.accountId).toBe('123');
  });

  it('should call generateReport on form submit', () => {
    const service = jest.spyOn(component['_reportService'], 'generateReport');
    component.fromDate = '2023-01-01';
    component.toDate = '2023-12-31';
    component.generateReport();
    expect(service).toHaveBeenCalledWith(
      component.accountId,
      component.fromDate+'T00:00:00',
      component.toDate+'T23:59:59',
    );
  });

  it('should call generateReport on data reception', () => {
    const service = jest.spyOn(component['_reportService'], 'generateReport').mockReturnValue(of('mockedBase64String'));
    component.fromDate = '2023-01-01';
    component.toDate = '2023-12-31';
    component.generateReport();
    expect(service).toHaveBeenCalledWith(
      component.accountId,
      component.fromDate+'T00:00:00',
      component.toDate+'T23:59:59',
    );
  });

  it('should return false when dates are invalid', () => {
    component.fromDate = '';
    component.toDate = '';
    expect(component['_validateDates']()).toBe(false);
  });

  it('should return false when dates are invalid about who is bigger', () => {
    component.fromDate = '2023-12-31';
    component.toDate = '2023-01-01';
    expect(component['_validateDates']()).toBe(false);
  });

  it('should load account on _loadAccount call', () => {
    const service = jest.spyOn(component['_accountService'], 'getAccountById').mockReturnValue(of(mockAccount));
    component['_loadAccount']();
    expect(service).toHaveBeenCalledWith(component.accountId);
    expect(component.account).toEqual(mockAccount);
  });
});
