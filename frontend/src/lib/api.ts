const API_BASE_URL = 'http://localhost:8000';

export interface FormatRequest {
  text: string;
  style: string;
}

export interface FormatResponse {
  original_text: string;
  formatted_text: string;
  style: string;
}

export async function formatText(request: FormatRequest): Promise<FormatResponse> {
  const response = await fetch(`${API_BASE_URL}/format`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ detail: 'Error desconocido' }));
    throw new Error(error.detail || 'Error al formatear el texto');
  }

  return response.json();
}

