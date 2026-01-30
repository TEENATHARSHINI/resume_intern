import React, { createContext, useContext, useState, useCallback } from 'react';
import { ResumeAnalysis, AnalysisContextType } from '../types';
import { generateMockAnalysis } from '../utils/analysisHelper';

const AnalysisContext = createContext<AnalysisContextType | undefined>(undefined);

export const AnalysisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [analyses, setAnalyses] = useState<ResumeAnalysis[]>(() => {
    const stored = localStorage.getItem('analyses');
    return stored ? JSON.parse(stored) : [];
  });
  const [currentAnalysis, setCurrentAnalysis] = useState<ResumeAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const uploadResume = useCallback(async (file: File, jobDescription: string, role: string) => {
    setLoading(true);
    try {
      // Simulate API call and analysis
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const analysis = generateMockAnalysis(file.name, jobDescription, role as any);
      
      const newAnalyses = [analysis, ...analyses];
      setAnalyses(newAnalyses);
      setCurrentAnalysis(analysis);
      localStorage.setItem('analyses', JSON.stringify(newAnalyses));
    } finally {
      setLoading(false);
    }
  }, [analyses]);

  const selectAnalysis = useCallback((id: string) => {
    const analysis = analyses.find(a => a.id === id);
    if (analysis) {
      setCurrentAnalysis(analysis);
    }
  }, [analyses]);

  const deleteAnalysis = useCallback((id: string) => {
    const newAnalyses = analyses.filter(a => a.id !== id);
    setAnalyses(newAnalyses);
    localStorage.setItem('analyses', JSON.stringify(newAnalyses));
    if (currentAnalysis?.id === id) {
      setCurrentAnalysis(null);
    }
  }, [analyses, currentAnalysis]);

  return (
    <AnalysisContext.Provider
      value={{ analyses, currentAnalysis, uploadResume, selectAnalysis, deleteAnalysis, loading }}
    >
      {children}
    </AnalysisContext.Provider>
  );
};

export const useAnalysis = () => {
  const context = useContext(AnalysisContext);
  if (!context) throw new Error('useAnalysis must be used within AnalysisProvider');
  return context;
};
