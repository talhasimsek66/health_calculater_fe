import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CancerFormComponentv2 } from './cancer-form-componentv2';

describe('CancerFormComponentv2', () => {
  let component: CancerFormComponentv2;
  let fixture: ComponentFixture<CancerFormComponentv2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CancerFormComponentv2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CancerFormComponentv2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
