import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { feeInput, FeePredictionResult } from '../models/feeInput.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
@Injectable({ providedIn: 'root' })
export class FeeMeterService {
  constructor(private http: HttpClient) {}
  
  predictFeeCalculater(data: feeInput): Observable<FeePredictionResult> {
      return this.http.post<FeePredictionResult>('http://localhost:8000/predict2', data); 
  }
}
