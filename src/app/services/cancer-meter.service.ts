import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { cancerInput, CancerPredictionResult } from '../models/cancerInput.model';

@Injectable({
  providedIn: 'root'
})
@Injectable({ providedIn: 'root' })
export class CancerMeterService {
  constructor(private http: HttpClient) {}
  
  predictCancerCalculater(data: cancerInput): Observable<CancerPredictionResult> {
      return this.http.post<CancerPredictionResult>('http://localhost:8000/predict3', data); 
  }
}
