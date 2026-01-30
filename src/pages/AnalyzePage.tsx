import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { ResumeUpload } from '../components/ResumeUpload';
import { AnalysisResults } from '../components/AnalysisResults';
import { useAnalysis } from '../context/AnalysisContext';

export const AnalyzePage: React.FC = () => {
  const { uploadResume, currentAnalysis, loading } = useAnalysis();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {!currentAnalysis ? (
              <>
                <div className="mb-8 animate-slideUp">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    Analyze Your Resume
                  </h1>
                  <p className="text-gray-600">
                    Upload your resume and paste a job description to get AI-powered insights
                  </p>
                </div>

                <ResumeUpload onAnalyze={uploadResume} loading={loading} />
              </>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-8">
                  <button
                    onClick={() => {
                      window.location.reload();
                    }}
                    className="text-primary-600 hover:text-primary-700 font-medium"
                  >
                    ← Back
                  </button>
                  <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
                </div>

                <AnalysisResults analysis={currentAnalysis} />

                {/* Download Button */}
                <div className="mt-8 flex gap-4">
                  <button
                    onClick={() => {
                      alert('Report download feature - downloads PDF with analysis details');
                    }}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-lg hover:shadow-lg transition"
                  >
                    📥 Download Report
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(JSON.stringify(currentAnalysis, null, 2));
                      alert('Analysis data copied to clipboard!');
                    }}
                    className="flex-1 px-6 py-3 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition"
                  >
                    📋 Copy Results
                  </button>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
