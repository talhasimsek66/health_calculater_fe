import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FeeMeterService } from '../../services/fee-meter.service';
import { feeInput } from '../../models/feeInput.model';
import { CommonModule, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-fee-form-componentv2',
  imports: [ReactiveFormsModule,CommonModule,FormsModule],
  templateUrl: './fee-form-componentv2.html',
  styleUrl: './fee-form-componentv2.css'
})
export class FeeFormComponentv2 {

  readonly Math = Math;
  private fb = inject(FormBuilder);
  result: any;


  form = this.fb.group({
    yas: [1, [Validators.required, Validators.min(1), Validators.max(100)]],
    bmi: [25, [Validators.required, Validators.min(25), Validators.max(40)]],
    cocuk_sayisi: [0, [Validators.required, Validators.min(1), Validators.max(10)]],
    cinsiyet_male: [null as unknown as number, [Validators.required, Validators.min(0), Validators.max(1)]],
    sigara_yes:    [null as unknown as number, [Validators.required, Validators.min(0), Validators.max(1)]],

  });

  constructor(private feeService: FeeMeterService,private cdr: ChangeDetectorRef) { }

  predict() {

    // console.log(this.form.value);

    let data: feeInput = this.form.value as feeInput;
    data.sigara_yes= +data.sigara_yes!;
    data.cinsiyet_male= +data.cinsiyet_male!;

    // let data : StressInput = Object.assign({}, this.form.value);

    console.log('Form verisi:', data);



    this.feeService.predictFeeCalculater(data).subscribe({
      next: (res) => {
        console.log('Backend cevabı:', res);
        this.result = res;
        console.log(this.result)
        this.cdr.markForCheck(); 
      },
      error: (err) => {
        console.error('Hata:', err);
      }
    });
  }

}


