import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StressFormComponentv2 } from './stress-form-componentv2';

describe('StressFormComponentv2', () => {
  let component: StressFormComponentv2;
  let fixture: ComponentFixture<StressFormComponentv2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StressFormComponentv2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StressFormComponentv2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
