import { API_BASE_URL } from "@/lib/constants";
import type { ConversionResult } from "@/lib/types";


type ApiErrorPayload = {
  detail?:
    | string
    | {
        code?: string;
        message?: string;
        hint?: string;
      };
};


export async function convertFile(file: File): Promise<ConversionResult> {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/api/v1/convert`, {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    let errorMessage = "The file could not be converted.";

    try {
      const payload = (await response.json()) as ApiErrorPayload;
      if (typeof payload.detail === "string") {
        errorMessage = payload.detail;
      } else if (payload.detail?.message) {
        errorMessage = payload.detail.message;
        if (payload.detail.hint) {
          errorMessage = `${errorMessage} ${payload.detail.hint}`;
        }
      }
    } catch {
      errorMessage = "The conversion request failed with an unreadable error.";
    }

    throw new Error(errorMessage);
  }

  return (await response.json()) as ConversionResult;
}
