import { TestBed } from '@angular/core/testing';

import { FeeMeterService } from './fee-meter.service';

describe('FeeMeterService', () => {
  let service: FeeMeterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FeeMeterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
