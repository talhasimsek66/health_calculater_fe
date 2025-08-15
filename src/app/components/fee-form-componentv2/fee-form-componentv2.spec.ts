import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeeFormComponentv2 } from './fee-form-componentv2';

describe('FeeFormComponentv2', () => {
  let component: FeeFormComponentv2;
  let fixture: ComponentFixture<FeeFormComponentv2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeeFormComponentv2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeeFormComponentv2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
