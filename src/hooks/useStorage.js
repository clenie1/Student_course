// hooks/useStorage.js
import { useState, useEffect } from 'react';

export const useStorage = () => {
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('eduecho_feedback_data');
    if (stored) {
      setSubmissions(JSON.parse(stored));
    } else {
      // Seed demo data
      const demoData = [
        {
          id: 'h1',
          type: 'feedback',
          title: 'Great interactive lectures',
          rating: 5,
          comment: 'The professor uses real-world examples and makes complex topics easy to understand.',
          date: new Date(2025, 3, 10).toISOString(),
          courseCode: 'CS101'
        },
        {
          id: 'h2',
          type: 'evaluation',
          title: 'Data Structures - Prof. Johnson',
          rating: 4,
          comment: 'Well-structured but assignments were heavy. Good practical examples.',
          date: new Date(2025, 3, 5).toISOString(),
          courseCode: 'CS202'
        },
        {
          id: 'h3',
          type: 'feedback',
          title: 'Course materials accessibility',
          rating: 4,
          comment: 'Slides were clear and well-organized. Would appreciate more practice problems.',
          date: new Date(2025, 3, 1).toISOString(),
          courseCode: 'MATH210'
        }
      ];
      setSubmissions(demoData);
      localStorage.setItem('eduecho_feedback_data', JSON.stringify(demoData));
    }
  }, []);

  const addSubmission = (submission) => {
    const newSubmission = {
      ...submission,
      id: Date.now() + '-' + Math.random().toString(36).substr(2, 8)
    };
    const updatedSubmissions = [newSubmission, ...submissions];
    setSubmissions(updatedSubmissions);
    localStorage.setItem('eduecho_feedback_data', JSON.stringify(updatedSubmissions));
  };

  return { submissions, addSubmission };
};