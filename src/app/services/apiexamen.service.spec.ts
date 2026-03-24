import { TestBed } from '@angular/core/testing';

import { ApiexamenService } from './apiexamen.service';

describe('ApiexamenService', () => {
  let service: ApiexamenService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApiexamenService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
