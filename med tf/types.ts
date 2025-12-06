export enum AppView {
  HOME = 'HOME',
  CHAT = 'CHAT',
  SUMMARIZER = 'SUMMARIZER',
  SYMPTOMS = 'SYMPTOMS',
  IMAGE = 'IMAGE',
  ABOUT = 'ABOUT'
}

export enum Language {
  ENGLISH = 'English',
  HINDI = 'Hindi'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface SymptomResult {
  possibleConditions: string[];
  urgencyLevel: 'Low' | 'Medium' | 'High';
  careTips: string[];
  consultDoctorMessage: string;
}

export interface SummaryResult {
  mainCondition: string;
  importantValues: string[];
  concernAreas: string[];
  suggestedCheckups: string[];
  simpleSummary: string;
}
