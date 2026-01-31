
export interface Word {
  id: number;
  english: string;
  japanese: string;
  example?: string;
  exampleMeaning?: string;
}

export enum AppMode {
  HOME = 'HOME',
  FLASHCARDS = 'FLASHCARDS',
  LIST = 'LIST',
  QUIZ = 'QUIZ',
  GRID = 'GRID',
  GRAMMAR_BOOK = 'GRAMMAR_BOOK',
  GRAMMAR_TERMS = 'GRAMMAR_TERMS',
  GRAMMAR_QUIZ = 'GRAMMAR_QUIZ',     // Existing Term Quiz
  GRAMMAR_RULE_QUIZ = 'GRAMMAR_RULE_QUIZ', // New Rule Quiz
  TOEIC_QUIZ = 'TOEIC_QUIZ',
  MISTAKE_CLINIC = 'MISTAKE_CLINIC',
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  isFinished: boolean;
  history: boolean[]; // true if correct, false if wrong
}

export interface GrammarPage {
  id: string;
  title: string;
  imageUrl: string;
  notes: string;
}

export interface GrammarTerm {
  id: number;
  term: string;
  description: string;
}

export interface GrammarRuleQuestion {
  id: number;
  category: string; // Added category
  question: string;
  choices: string[];
  correct: string;
  explanation: string;
}

export interface MistakeLog {
  id: string;
  questionId: number;
  mistakeType: 'VOCAB' | 'GRAMMAR' | 'READING' | 'TIME' | 'OTHER';
  tags: string[];
  userMemo: string;
  createdAt: number;
}