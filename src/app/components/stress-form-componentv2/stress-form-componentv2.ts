import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { StressMeterService } from '../../services/stress-meter.service';
import { StressInput, StressPredictionResult } from '../../models/stressInput.model';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-stress-form-componentv2',
  imports: [ReactiveFormsModule,CommonModule,FormsModule],
  templateUrl: './stress-form-componentv2.html',
  styleUrl: './stress-form-componentv2.css'
})
export class StressFormComponentv2 {
  readonly Math = Math;
  private fb = inject(FormBuilder);
  result: any

  fields = [
    { key: 'ozsaygi', label: 'Özsaygı' },
    { key: 'mental_saglik', label: 'Mental Sağlık' },
    { key: 'depresyon', label: 'Depresyon Seviyesi' },
    { key: 'bas_agrisi', label: 'Baş Ağrısı' },
    { key: 'uyku_kalitesi', label: 'Uyku Kalitesi' },
    { key: 'nefes_problemi', label: 'Nefes Problemi' },
    { key: 'ses_seviyesi', label: 'Ses Seviyesi' },
    { key: 'yasam_kosullari', label: 'Yaşam Koşulları' },
    { key: 'guvenlik', label: 'Güvenlik Hissi' },
    { key: 'basit_ihtiyaclar', label: 'Gelir Seviyesi' }
  ];


  form = this.fb.group({
    ozsaygi: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    mental_saglik: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    depresyon: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    bas_agrisi: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    uyku_kalitesi: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    nefes_problemi: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    ses_seviyesi: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    yasam_kosullari: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    guvenlik: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
    basit_ihtiyaclar: [1, [Validators.required, Validators.min(1), Validators.max(10)]],
  });

  constructor(private stressService: StressMeterService,private cdr: ChangeDetectorRef) { }

  predict() {

    // console.log(this.form.value);

    let data: StressInput = this.form.value as StressInput;

    // let data : StressInput = Object.assign({}, this.form.value);

    console.log('Form verisi:', data);



    this.stressService.predictStressLevel(data).subscribe({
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
