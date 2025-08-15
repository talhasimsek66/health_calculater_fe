import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StressMeterService } from '../../services/stress-meter.service';
import { StressInput } from '../../models/stressInput.model';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  formData: StressInput = {
    ozsaygi: 5,
    mental_saglik: 5,
    bas_agrisi: 5,
    uyku_kalitesi: 5,
    nefes_problemi: 5,
    ses_seviyesi: 5,
    yasam_kosullari: 5,
    guvenlik: 5,
    basit_ihtiyaclar: 5
  };

  result: any;
  loading = false;

  constructor(private stressService: StressMeterService) {}

  predict() {
    this.loading = true;
    this.stressService.predictStressLevel(this.formData).subscribe({
      next: (res) => {
        this.result = res;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
}
