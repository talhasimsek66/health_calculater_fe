export interface cancerInput {
  yas?: number;
  cinsiyet?: number;
  bmi?: number;
  sigara?: number;
  genetik_risk?: number;
  fiziksel_aktivite?: number;
  alkol?: number;
  kanser_gecmisi?: number;
  
}

export interface CancerPredictionResult {
  prediction: number;
}

