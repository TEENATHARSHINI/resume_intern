import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { Card } from '../components/Card';
import { useAnalysis } from '../context/AnalysisContext';
import { Trash2, Eye } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const { analyses, deleteAnalysis, selectAnalysis } = useAnalysis();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (analyses.length === 0) {
    return (
      <div className="flex h-screen bg-gray-50 overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        <div className="flex-1 flex flex-col overflow-hidden">
          <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

          <main className="flex-1 overflow-auto flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📄</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No Analyses Yet</h2>
              <p className="text-gray-600 mb-6">
                Start by uploading your resume to get your first analysis
              </p>
              <a
                href="/analyze"
                className="inline-block px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold rounded-lg hover:shadow-lg transition"
              >
                Analyze Now
              </a>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8 animate-slideUp">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Analysis History
              </h1>
              <p className="text-gray-600">
                View and manage all your resume analyses ({analyses.length})
              </p>
            </div>

            <div className="space-y-4">
              {analyses.map(analysis => (
                <Card key={analysis.id} hover>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {analysis.fileName}
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <p className="text-gray-500">Resume Score</p>
                          <p className="text-xl font-bold text-primary-600">
                            {analysis.score}%
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Job Match</p>
                          <p className="text-xl font-bold text-accent-600">
                            {analysis.jobMatchPercentage}%
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Role</p>
                          <p className="font-medium text-gray-900 capitalize">
                            {analysis.role.replace('-', ' ')}
                          </p>
                        </div>
                        <div>
                          <p className="text-gray-500">Date</p>
                          <p className="font-medium text-gray-900">
                            {new Date(analysis.uploadedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {analysis.extractedSkills.slice(0, 3).map(skill => (
                          <span
                            key={skill}
                            className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full"
                          >
                            {skill}
                          </span>
                        ))}
                        {analysis.extractedSkills.length > 3 && (
                          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full">
                            +{analysis.extractedSkills.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => selectAnalysis(analysis.id)}
                        className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition"
                        title="View details"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Delete this analysis?')) {
                            deleteAnalysis(analysis.id);
                          }
                        }}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                        title="Delete analysis"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};
