import { TestBed } from '@angular/core/testing';

import { CancerMeterService } from './cancer-meter.service';

describe('CancerMeterService', () => {
  let service: CancerMeterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CancerMeterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
