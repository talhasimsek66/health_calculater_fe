export interface StressInput {
  ozsaygi?: number;
  mental_saglik?: number;
  bas_agrisi?: number;
  uyku_kalitesi?: number;
  nefes_problemi?: number;
  ses_seviyesi?: number;
  yasam_kosullari?: number;
  guvenlik?: number;
  basit_ihtiyaclar?: number;
}

export interface StressPredictionResult {
  prediction: number;
}