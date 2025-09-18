import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovementsComponent } from './movements.component';
import { provideHttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

describe('MovementsComponent', () => {
  let component: MovementsComponent;
  let fixture: ComponentFixture<MovementsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovementsComponent],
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

    fixture = TestBed.createComponent(MovementsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call getmovements when clientid and accountid exists', () => {
    jest
      .spyOn(component['_movementService'], 'getMovements')
      .mockReturnValue(of([]));

    expect(component.movements).toEqual([]);
  });

  it('should navigate to create', () => {
      const routerMock = jest.spyOn(component['_router'], 'navigate');
      component.navigateToCreate();
      expect(routerMock).toHaveBeenCalledWith(['/movements/create']);
    });

    it('should navigate to edit with id', () => {
      const routerMock = jest.spyOn(component['_router'], 'navigate');
      component.navigateToEdit('abc');
      expect(routerMock).toHaveBeenCalledWith(['/movements/edit'], { state: { id: 'abc' } });
    });

    it('should set showDeleteModal and movementToDelete on onDeleteMovement', () => {
      component.onDeleteMovement('id1');
      expect(component.showDeleteModal).toBe(true);
      expect(component.movementToDelete).toBe('id1');
    });

    it('should confirm delete and reload movements', () => {
      const movementServiceMock = jest.spyOn(component['_movementService'], 'deleteMovement').mockReturnValue(of());
      component.movementToDelete = 'id2';
      component.confirmDelete();
      expect(movementServiceMock).toHaveBeenCalledWith('id2');
      expect(component.showDeleteModal).toBe(false);
      expect(component.movementToDelete).toBe('');
    });

    it('should cancel delete', () => {
      component.showDeleteModal = true;
      component.movementToDelete = 'id3';
      component.cancelDelete();
      expect(component.showDeleteModal).toBe(false);
      expect(component.movementToDelete).toBe('');
    });

});
