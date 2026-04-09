import type { CardioPayload, CardioResponse, ModelName } from "./types";

const BASE_URL = process.env.NEXT_PUBLIC_BACKEND_URL;


export async function predictCardio(
  model: ModelName,
  payload: CardioPayload
): Promise<CardioResponse> {
  console.log(BASE_URL)
  const res = await fetch(`${BASE_URL}/predict/${model}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error(`Prediction failed: ${res.status}`);
  }

  const data = (await res.json()) as CardioResponse;
  return data;
}
