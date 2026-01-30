export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface ResumeAnalysis {
  id: string;
  fileName: string;
  score: number;
  jobMatchPercentage: number;
  extractedSkills: string[];
  missingSkills: string[];
  feedback: string[];
  role: 'developer' | 'data-analyst' | 'designer';
  uploadedAt: Date;
}

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

export interface AnalysisContextType {
  analyses: ResumeAnalysis[];
  currentAnalysis: ResumeAnalysis | null;
  uploadResume: (file: File, jobDescription: string, role: string) => Promise<void>;
  selectAnalysis: (id: string) => void;
  deleteAnalysis: (id: string) => void;
  loading: boolean;
}
