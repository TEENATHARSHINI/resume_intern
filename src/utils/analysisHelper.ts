import { ResumeAnalysis } from '../types';

const skillSets = {
  developer: {
    common: ['JavaScript', 'React', 'Node.js', 'Python', 'TypeScript', 'Git', 'REST API', 'SQL', 'HTML', 'CSS'],
    missing: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'GraphQL'],
  },
  'data-analyst': {
    common: ['Python', 'SQL', 'Excel', 'Tableau', 'Power BI', 'Statistics', 'R', 'Pandas'],
    missing: ['Machine Learning', 'Apache Spark', 'Big Data', 'ETL', 'Data Warehouse'],
  },
  designer: {
    common: ['Figma', 'Adobe XD', 'UI Design', 'UX Design', 'Prototyping', 'Wireframing'],
    missing: ['Motion Design', 'Web Design', 'Branding', 'Design Systems', 'CSS'],
  },
};

const feedbackTemplates = {
  developer: [
    'Consider adding more backend technologies like Docker and Kubernetes',
    'Your frontend skills are strong, but cloud deployment experience would help',
    'Include CI/CD pipeline experience for modern development workflows',
  ],
  'data-analyst': [
    'Machine learning skills would enhance your data science capabilities',
    'Consider adding big data technologies like Apache Spark',
    'Data visualization tools like Tableau are increasingly important',
  ],
  designer: [
    'Design system experience would be valuable in larger teams',
    'Motion design and animation skills are becoming more important',
    'Consider learning some CSS for better developer collaboration',
  ],
};

export const generateMockAnalysis = (
  fileName: string,
  jobDescription: string,
  role: 'developer' | 'data-analyst' | 'designer'
): ResumeAnalysis => {
  const skills = skillSets[role];
  const feedback = feedbackTemplates[role];

  // Calculate scores based on job description keywords
  const jobKeywords = jobDescription.toLowerCase().split(/\s+/);
  const matchedSkills = skills.common.filter(skill =>
    jobKeywords.some(keyword => keyword.includes(skill.toLowerCase().slice(0, 3)))
  );

  const score = Math.min(95, 65 + matchedSkills.length * 5 + Math.random() * 10);
  const jobMatchPercentage = Math.min(90, 55 + matchedSkills.length * 6 + Math.random() * 10);

  return {
    id: 'analysis_' + Date.now(),
    fileName,
    score: Math.round(score),
    jobMatchPercentage: Math.round(jobMatchPercentage),
    extractedSkills: matchedSkills.length > 0 ? matchedSkills : skills.common.slice(0, 6),
    missingSkills: skills.missing.slice(0, 3),
    feedback: feedback.slice(0, 2),
    role,
    uploadedAt: new Date(),
  };
};
