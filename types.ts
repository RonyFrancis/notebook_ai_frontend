
export type Role = 'user' | 'assistant';
export type Theme = 'light' | 'dark';

export interface Message {
  id: string;
  role: Role;
  content: string;
  timestamp: Date;
}

export interface UploadedDocument {
  id: string;
  name: string;
  size: number;
  status: 'uploading' | 'ready' | 'error';
  url?: string; // Local URL for previewing
  errorMessage?: string;
}

export interface QueryResponse {
  answer?: string;
  error?: string;
}
