import type { ModelName } from "./types";

export const genderOptions = [
  { label: "Male", value: 1 as const },
  { label: "Female", value: 0 as const },
];

export const yesNoOptions = [
  { label: "Yes", value: 1 as const },
  { label: "No", value: 0 as const },
];

export const cholOptions = [
  { label: "Normal", value: 1 as const },
  { label: "Above Normal", value: 2 as const },
  { label: "High", value: 3 as const },
];

export const glucOptions = cholOptions;

export const modelOptions: { label: string; value: ModelName }[] = [
  { label: "Random Forest (Recommended)", value: "rf" },
  { label: "Gradient Boosting", value: "gb" },
  { label: "Decision Tree", value: "dt" },
  { label: "Logistic Regression", value: "lgr" },
];

export const modelLabels: Record<ModelName, string> = {
  rf: "Random Forest",
  gb: "Gradient Boosting",
  dt: "Decision Tree",
  lgr: "Logistic Regression",
};
