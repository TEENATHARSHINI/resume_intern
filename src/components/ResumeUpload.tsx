import React, { useState } from 'react';
import { Upload, File, AlertCircle } from 'lucide-react';
import { Button, TextArea } from './Form';
import { Card } from './Card';

interface ResumeUploadProps {
  onAnalyze: (file: File, jobDescription: string, role: string) => Promise<void>;
  loading?: boolean;
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({ onAnalyze, loading = false }) => {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  const [role, setRole] = useState<'developer' | 'data-analyst' | 'designer'>('developer');
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');

  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === 'dragenter' || e.type === 'dragover');
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles.length > 0) {
      const droppedFile = droppedFiles[0];
      if (droppedFile.type === 'application/pdf' || droppedFile.name.endsWith('.docx')) {
        setFile(droppedFile);
        setError('');
      } else {
        setError('Please upload a PDF or DOCX file');
      }
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      const selectedFile = files[0];
      if (selectedFile.type === 'application/pdf' || selectedFile.name.endsWith('.docx')) {
        setFile(selectedFile);
        setError('');
      } else {
        setError('Please upload a PDF or DOCX file');
      }
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError('Please upload a resume');
      return;
    }
    if (!jobDescription.trim()) {
      setError('Please enter a job description');
      return;
    }

    try {
      await onAnalyze(file, jobDescription, role);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
    }
  };

  return (
    <div className="space-y-6">
      {/* File Upload */}
      <Card>
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900">Upload Resume</h3>
          <p className="text-sm text-gray-600">PDF or DOCX format</p>
        </div>

        <div
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition ${
            dragActive
              ? 'border-primary-500 bg-primary-50'
              : file
              ? 'border-green-300 bg-green-50'
              : 'border-gray-300 hover:border-primary-400'
          }`}
        >
          <input
            type="file"
            accept=".pdf,.docx"
            onChange={handleFileInput}
            className="hidden"
            id="file-input"
          />

          {!file ? (
            <>
              <label
                htmlFor="file-input"
                className="flex flex-col items-center gap-3 cursor-pointer"
              >
                <Upload className="w-10 h-10 text-primary-500" />
                <div>
                  <p className="font-semibold text-gray-900">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-600">PDF or DOCX up to 10MB</p>
                </div>
              </label>
            </>
          ) : (
            <div className="flex items-center justify-center gap-3">
              <File className="w-8 h-8 text-green-600" />
              <div className="text-left">
                <p className="font-semibold text-gray-900">{file.name}</p>
                <p className="text-sm text-gray-600">
                  {(file.size / 1024).toFixed(2)} KB
                </p>
              </div>
              <button
                onClick={() => setFile(null)}
                className="ml-auto text-red-600 hover:text-red-700 font-medium"
              >
                Remove
              </button>
            </div>
          )}
        </div>
      </Card>

      {/* Role Selection */}
      <Card>
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Role
          </label>
        </div>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as any)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:outline-none"
        >
          <option value="developer">Software Developer</option>
          <option value="data-analyst">Data Analyst</option>
          <option value="designer">Designer</option>
        </select>
      </Card>

      {/* Job Description */}
      <Card>
        <TextArea
          label="Job Description"
          placeholder="Paste the job description here to analyze how well your resume matches..."
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          rows={6}
        />
        <p className="text-xs text-gray-500 mt-2">
          The AI will analyze your resume against this job description
        </p>
      </Card>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Analyze Button */}
      <Button
        size="lg"
        onClick={handleAnalyze}
        loading={loading}
        disabled={!file}
        className="w-full"
      >
        Analyze Resume with AI
      </Button>
    </div>
  );
};
