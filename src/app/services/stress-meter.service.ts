import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StressInput, StressPredictionResult } from '../models/stressInput.model';



@Injectable({ providedIn: 'root' })
export class StressMeterService {
  constructor(private http: HttpClient) {}

  predictStressLevel(data: StressInput): Observable<StressPredictionResult> {
    return this.http.post<StressPredictionResult>('http://localhost:8000/predict', data);
  }
}
