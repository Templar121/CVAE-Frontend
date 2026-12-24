import type {
  GenerateSpectrumRequest,
  GenerateSpectrumResponse,
  EncodeRequest,
  EncodeResponse,
  ModelInfoResponse,
  HealthResponse,
} from './types';

// http://127.0.0.1:8000
//https://cvae-api.onrender.com
const API_BASE_URL = 'https://cvae-api.onrender.com';

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Unknown error');
    throw new Error(
      `API Error (${response.status}): ${errorText || response.statusText}`
    );
  }

  return response.json();
}

export async function checkHealth(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>('/health');
}

export async function generateSpectrum(
  params: GenerateSpectrumRequest
): Promise<GenerateSpectrumResponse> {
  return apiRequest<GenerateSpectrumResponse>('/generate-spectrum', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function encode(
  params: EncodeRequest
): Promise<EncodeResponse> {
  const requestBody = {
    ...params,
    sampling: params.sampling || 'deterministic'
  };

  return apiRequest<EncodeResponse>('/encode', {
    method: 'POST',
    body: JSON.stringify(requestBody),
  });
}

export async function getModelInfo(): Promise<ModelInfoResponse> {
  return apiRequest<ModelInfoResponse>('/model-info');
}
