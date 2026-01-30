import React from 'react';
import { Card } from './Card';
import { ResumeAnalysis } from '../types';
import { TrendingUp, CheckCircle, AlertCircle, MessageSquare } from 'lucide-react';

interface AnalysisResultsProps {
  analysis: ResumeAnalysis;
}

export const AnalysisResults: React.FC<AnalysisResultsProps> = ({ analysis }) => {
  const progressColor = analysis.score >= 80 ? 'bg-green-500' : analysis.score >= 60 ? 'bg-yellow-500' : 'bg-red-500';
  const matchColor = analysis.jobMatchPercentage >= 80 ? 'bg-green-500' : analysis.jobMatchPercentage >= 60 ? 'bg-yellow-500' : 'bg-red-500';

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-6 border border-primary-200">
        <div>
          <p className="text-sm text-primary-600 font-semibold mb-1">Analysis Complete</p>
          <h2 className="text-2xl font-bold text-gray-900">{analysis.fileName}</h2>
          <p className="text-sm text-gray-600 mt-2">
            Analyzed for: <span className="font-semibold capitalize">{analysis.role.replace('-', ' ')}</span>
          </p>
        </div>
      </div>

      {/* Scores Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Resume Score */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Resume Score</h3>
            <TrendingUp className="w-5 h-5 text-primary-500" />
          </div>

          <div className="relative mb-4">
            <div className="text-center">
              <span className="text-4xl font-bold text-gray-900">{analysis.score}</span>
              <span className="text-xl text-gray-500">/100</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full ${progressColor} rounded-full transition-all duration-1000`}
              style={{ width: `${analysis.score}%` }}
            />
          </div>

          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              {analysis.score >= 80
                ? '✨ Excellent match for this role!'
                : analysis.score >= 60
                ? '👍 Good foundation, consider improvements'
                : '📈 Build more skills in this domain'}
            </p>
          </div>
        </Card>

        {/* Job Match */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">Job Match</h3>
            <CheckCircle className="w-5 h-5 text-accent-500" />
          </div>

          <div className="relative mb-4">
            <div className="text-center">
              <span className="text-4xl font-bold text-gray-900">
                {analysis.jobMatchPercentage}
              </span>
              <span className="text-xl text-gray-500">%</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full ${matchColor} rounded-full transition-all duration-1000`}
              style={{ width: `${analysis.jobMatchPercentage}%` }}
            />
          </div>

          <div className="mt-4 p-3 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              {analysis.jobMatchPercentage >= 80
                ? 'You match this job perfectly!'
                : analysis.jobMatchPercentage >= 60
                ? 'Strong match with some gaps'
                : 'Consider developing more relevant skills'}
            </p>
          </div>
        </Card>
      </div>

      {/* Skills Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Extracted Skills */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <h3 className="text-lg font-bold text-gray-900">Your Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.extractedSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-medium hover:shadow-md transition cursor-pointer"
                title="Skill found in your resume"
              >
                ✓ {skill}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">
            {analysis.extractedSkills.length} skills identified in your resume
          </p>
        </Card>

        {/* Missing Skills */}
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-orange-500" />
            <h3 className="text-lg font-bold text-gray-900">Missing Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {analysis.missingSkills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 bg-orange-100 text-orange-700 rounded-full text-sm font-medium hover:shadow-md transition cursor-pointer"
                title="Focus on developing this skill"
              >
                ◊ {skill}
              </span>
            ))}
          </div>
          <p className="text-xs text-gray-500 mt-4">
            Focus on these to strengthen your application
          </p>
        </Card>
      </div>

      {/* Feedback */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5 text-primary-500" />
          <h3 className="text-lg font-bold text-gray-900">AI Recommendations</h3>
        </div>
        <div className="space-y-3">
          {analysis.feedback.map((item, idx) => (
            <div key={idx} className="flex gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-1 bg-primary-500 rounded-full flex-shrink-0" />
              <p className="text-sm text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
