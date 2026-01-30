import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';
import { Card, StatCard } from '../components/Card';
import { Button } from '../components/Form';
import { useAuth } from '../context/AuthContext';
import { useAnalysis } from '../context/AnalysisContext';
import { FileText, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { analyses } = useAnalysis();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const totalAnalyses = analyses.length;
  const avgScore = analyses.length > 0
    ? Math.round(analyses.reduce((sum, a) => sum + a.score, 0) / analyses.length)
    : 0;
  const topScore = analyses.length > 0 ? Math.max(...analyses.map(a => a.score)) : 0;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Section */}
            <div className="mb-8 animate-slideUp">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome back, <span className="bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">{user?.name}</span>!
              </h1>
              <p className="text-gray-600">
                Ready to analyze your resume and land that perfect job?
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-slideUp">
              <StatCard
                icon={<FileText className="w-6 h-6 text-primary-600" />}
                label="Resumes Analyzed"
                value={totalAnalyses}
              />
              <StatCard
                icon={<TrendingUp className="w-6 h-6 text-accent-600" />}
                label="Average Score"
                value={`${avgScore}%`}
              />
              <StatCard
                icon={<Zap className="w-6 h-6 text-yellow-600" />}
                label="Best Score"
                value={`${topScore}%`}
              />
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Start Analysis Card */}
              <Card className="bg-gradient-to-br from-primary-500 to-accent-500 text-white border-none hover:shadow-xl transition">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Start New Analysis</h3>
                    <p className="text-white/90 text-sm">
                      Upload your resume and paste a job description to get AI-powered insights
                    </p>
                  </div>
                </div>
                <Button
                  variant="secondary"
                  className="w-full justify-center gap-2 bg-white text-primary-600 hover:bg-gray-100 font-semibold"
                  onClick={() => navigate('/analyze')}
                >
                  Start Analysis <ArrowRight className="w-4 h-4" />
                </Button>
              </Card>

              {/* Recent Activity Card */}
              <Card>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Analyses</h3>
                {analyses.length > 0 ? (
                  <div className="space-y-3">
                    {analyses.slice(0, 3).map(analysis => (
                      <button
                        key={analysis.id}
                        onClick={() => navigate('/history')}
                        className="w-full p-3 hover:bg-gray-50 rounded-lg transition text-left border border-gray-200"
                      >
                        <p className="font-medium text-gray-900 truncate">{analysis.fileName}</p>
                        <div className="flex justify-between items-center mt-1">
                          <p className="text-xs text-gray-500">
                            Score: <span className="font-semibold text-primary-600">{analysis.score}</span>%
                          </p>
                          <p className="text-xs text-gray-500">
                            {new Date(analysis.uploadedAt).toLocaleDateString()}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FileText className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500 text-sm">No analyses yet</p>
                    <p className="text-xs text-gray-400 mt-1">Upload a resume to get started</p>
                  </div>
                )}
              </Card>
            </div>

            {/* Tips Section */}
            <Card className="bg-blue-50 border border-blue-200">
              <h3 className="font-bold text-gray-900 mb-3">💡 Tips for Better Results</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Use clear, professional formatting in your resume</li>
                <li>✓ Include relevant keywords from the job description</li>
                <li>✓ Highlight your most relevant skills and experience</li>
                <li>✓ Paste the complete job description for accurate matching</li>
              </ul>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
};
