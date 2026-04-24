import React, { useState } from 'react';
import { useStorage } from '../hooks/useStorage';
import StarRating from './StarRating';

const FeedbackForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    courseCode: '',
    rating: 0,
    comment: ''
  });
  const { addSubmission } = useStorage();
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('Please enter a course/topic name');
      return;
    }
    if (formData.rating === 0) {
      alert('Please select a rating');
      return;
    }

    addSubmission({
      type: 'feedback',
      title: formData.title,
      rating: formData.rating,
      comment: formData.comment || 'No additional comments',
      courseCode: formData.courseCode || 'General',
      date: new Date().toISOString()
    });

    setFormData({ title: '', courseCode: '', rating: 0, comment: '' });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
          <span className="bg-indigo-100 p-2 rounded-xl">📢</span> 
          Share your feedback
        </h2>
        <p className="text-gray-500 mt-1">Your voice helps improve academic experience</p>
      </div>
      
      <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 border border-indigo-50">
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block text-gray-700 font-semibold mb-2">
              Course / Topic <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              placeholder="e.g., Advanced Machine Learning, CS50 Lecture"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
            />
          </div>
          
          <div className="mb-5">
            <label className="block text-gray-700 font-semibold mb-2">
              Course Code (optional)
            </label>
            <input
              type="text"
              value={formData.courseCode}
              onChange={(e) => setFormData({ ...formData, courseCode: e.target.value })}
              placeholder="e.g., CS301"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 outline-none transition"
            />
          </div>
          
          <div className="mb-5">
            <label className="block text-gray-700 font-semibold mb-2">
              Rating (1-5) <span className="text-red-500">*</span>
            </label>
            <StarRating 
              rating={formData.rating} 
              onRatingChange={(rating) => setFormData({ ...formData, rating })} 
            />
          </div>
          
          <div className="mb-6">
            <label className="block text-gray-700 font-semibold mb-2">
              Detailed Comment
            </label>
            <textarea
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              rows="4"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-indigo-400 outline-none transition"
              placeholder="What worked well? Suggestions for improvement..."
            />
          </div>
          
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl w-full shadow transition transform active:scale-95"
          >
            Submit Feedback ✨
          </button>
        </form>
      </div>
      
      {showToast && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm shadow-lg z-50">
          Feedback submitted! Thank you for sharing.
        </div>
      )}
    </div>
  );
};

export default FeedbackForm;