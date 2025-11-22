export interface EducationalResponse {
  english: string;
  marathi: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content?: string; // For user messages
  response?: EducationalResponse; // For assistant messages
  timestamp: number;
}

export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}