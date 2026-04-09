export type ModelName = "rf" | "dt" | "lgr" | "gb";

export interface CardioPayload {
  age: number;          // years
  gender: 0 | 1;
  height: number;       // cm
  weight: number;       // kg
  ap_hi: number;        // systolic
  ap_lo: number;        // diastolic
  cholesterol: 1 | 2 | 3;
  gluc: 1 | 2 | 3;
  smoke: 0 | 1;
  alco: 0 | 1;
  active: 0 | 1;
  bmi: number;
}

export interface CardioResponse {
  model: ModelName;
  cardio: 0 | 1;
  confidence: number;   // 0–1
}
