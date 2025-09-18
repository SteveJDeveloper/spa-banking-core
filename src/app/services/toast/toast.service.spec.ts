import { TestBed } from '@angular/core/testing';

import { ToastService } from './toast.service';

describe('ToastService', () => {
  let service: ToastService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ToastService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // it('should emit toast data when show is called', (done) => {
  //   service.show('success', 'Test Title', 'Test Content');
  //   service.getToast().subscribe((data) => {
  //     expect(data).toEqual({
  //       type: 'success',
  //       title: 'Test Title',
  //       content: 'Test Content'
  //     });
  //     done();
  //   });
  // });
});
