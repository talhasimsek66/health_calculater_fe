import { TestBed } from '@angular/core/testing';

import { StressMeterService } from './stress-meter.service';

describe('StressMeterService', () => {
  let service: StressMeterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StressMeterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
