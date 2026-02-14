
import { QueryResponse } from '../types';

const BASE_URL = 'http://localhost:8081';

export const uploadFile = async (file: File): Promise<void> => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${BASE_URL}/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Upload failed with status ${response.status}`);
  }
};

export const queryAssistant = async (query: string): Promise<string> => {
  const response = await fetch(`${BASE_URL}/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ query }),
  });

  if (!response.ok) {
    throw new Error(`Query failed with status ${response.status}`);
  }

  const data: { response?: string; answer?: string } = await response.json();
  // Handling potential variance in backend field naming (answer vs response)
  return data.answer || data.response || "No response received from assistant.";
};
