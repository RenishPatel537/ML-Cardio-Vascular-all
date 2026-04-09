export function calcBmi(weightKg: number, heightCm: number): number {
  if (!weightKg || !heightCm) return 0;
  const hM = heightCm / 100;
  if (hM <= 0) return 0;
  return +(weightKg / (hM * hM)).toFixed(1);
}

export function bmiCategory(bmi: number): string {
  if (!bmi) return "-";
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}
