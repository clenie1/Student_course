// components/HistoryView.jsx
import React from 'react';
import { useStorage } from '../hooks/useStorage';

const HistoryView = () => {
  const { submissions } = useStorage();

  if (submissions.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl shadow animate-fadeIn">
        <div className="text-5xl mb-3">📭</div>
        <h3 className="text-xl font-semibold text-gray-800">No submissions yet</h3>
        <p className="text-gray-500 mt-2">Use Feedback or Evaluation forms to add entries.</p>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn">
      <div className="flex justify-between items-center flex-wrap gap-2 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          📜 Your feedback & evaluations history
        </h2>
        <span className="text-xs bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full">
          {submissions.length} entries
        </span>
      </div>
      
      <div className="space-y-4">
        {submissions.map((entry) => (
          <div
            key={entry.id}
            className={`bg-white rounded-xl shadow-sm border-l-8 ${
              entry.type === 'feedback' ? 'border-l-indigo-400' : 'border-l-purple-400'
            } p-5 transition-all hover:shadow-md animate-slideIn`}
          >
            <div className="flex justify-between flex-wrap items-start gap-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  <span
                    className={`text-xs font-bold uppercase px-2 py-0.5 rounded-full ${
                      entry.type === 'feedback'
                        ? 'bg-indigo-100 text-indigo-700'
                        : 'bg-purple-100 text-purple-700'
                    }`}
                  >
                    {entry.type === 'feedback' ? '✏️ Feedback' : '📊 Evaluation'}
                  </span>
                  <h3 className="text-lg font-semibold text-gray-800">
                    {entry.title}
                  </h3>
                  {entry.courseCode && (
                    <span className="text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600">
                      {entry.courseCode}
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-yellow-400">
                    {'★'.repeat(entry.rating)}
                    {'☆'.repeat(5 - entry.rating)}
                  </div>
                  <span className="text-gray-400 text-sm">
                    {new Date(entry.date).toLocaleDateString()}
                  </span>
                </div>
                
                <p className="text-gray-600 mt-2 text-sm">
                  {entry.comment.length > 180 
                    ? entry.comment.substring(0, 180) + '...' 
                    : entry.comment}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HistoryView;