import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CancerMeterService } from '../../services/cancer-meter.service';
import { cancerInput } from '../../models/cancerInput.model';
import { CommonModule, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-cancer-form-componentv2',
  imports: [ReactiveFormsModule, CommonModule,FormsModule],
  templateUrl: './cancer-form-componentv2.html',
  styleUrl: './cancer-form-componentv2.css'
})
export class CancerFormComponentv2 {
  readonly Math = Math;
  private fb = inject(FormBuilder);
  result: any;

  
  

  form_canser = this.fb.group({
    yas: [1, [Validators.required, Validators.min(1), Validators.max(100)]],
    cinsiyet: [null as unknown as number, [Validators.required, Validators.min(0), Validators.max(1)]],
    bmi: [15, [Validators.required, Validators.min(15), Validators.max(40)]],
    sigara: [null as unknown as number, [Validators.required, Validators.min(0), Validators.max(1)]],
    genetik_risk: [null as unknown as number, [Validators.required, Validators.min(0), Validators.max(1)]],
    fiziksel_aktivite: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    alkol: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    kanser_gecmisi: [null as unknown as number, [Validators.required, Validators.min(0), Validators.max(1)]],

  });

  constructor(private cancerService: CancerMeterService,private cdr: ChangeDetectorRef) { }

  predict() {

    // console.log(this.form.value);

    let data: cancerInput = this.form_canser.value as cancerInput;

    // let data : StressInput = Object.assign({}, this.form.value);

    console.log('Form verisi:', data);



    this.cancerService.predictCancerCalculater(data).subscribe({
      next: (res) => { 
        debugger
        console.log('Backend cevabı:', res);
        this.result = res;
        console.log(this.result)
        this.cdr.markForCheck(); 
      },
      error: (err) => {
        debugger
        console.error('Hata:', err);
      }
    });
  }



}



