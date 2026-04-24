// components/EvaluationForm.jsx
import React, { useState } from 'react';
import { useStorage } from '../hooks/useStorage';
import StarRating from './StarRating';

const EvaluationForm = () => {
  const [formData, setFormData] = useState({
    course: '',
    instructor: '',
    rating: 0,
    comment: ''
  });
  const { addSubmission } = useStorage();
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.course.trim()) {
      alert('Please enter course name');
      return;
    }
    if (formData.rating === 0) {
      alert('Please select a rating');
      return;
    }

    addSubmission({
      type: 'evaluation',
      title: `${formData.course} - ${formData.instructor || 'Not specified'}`,
      rating: formData.rating,
      comment: formData.comment || 'No comment',
      courseCode: formData.course,
      instructor: formData.instructor || 'Not specified',
      date: new Date().toISOString()
    });

    setFormData({ course: '', instructor: '', rating: 0, comment: '' });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto animate-fadeIn">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-2">
          <span className="bg-purple-100 p-2 rounded-xl">📋</span> 
          Course Evaluation
        </h2>
        <p className="text-gray-500">Rate your course experience across key metrics</p>
      </div>
      
      <div className="bg-white rounded-2xl shadow-md p-6 md:p-8 border border-purple-50">
        <form onSubmit={handleSubmit}>
          <div className="mb-5">
            <label className="block font-semibold text-gray-800 mb-2">
              Course Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.course}
              onChange={(e) => setFormData({ ...formData, course: e.target.value })}
              required
              placeholder="e.g., Web Development"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-400 focus:border-purple-400 outline-none transition"
            />
          </div>
          
          <div className="mb-5">
            <label className="block font-semibold text-gray-800 mb-2">
              Instructor / Professor
            </label>
            <input
              type="text"
              value={formData.instructor}
              onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
              placeholder="Dr. Smith"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-400 outline-none transition"
            />
          </div>
          
          <div className="mb-5">
            <label className="block font-semibold text-gray-800 mb-2">
              Overall Course Rating <span className="text-red-500">*</span>
            </label>
            <StarRating 
              rating={formData.rating} 
              onRatingChange={(rating) => setFormData({ ...formData, rating })} 
            />
          </div>
          
          <div className="mb-5">
            <label className="block font-semibold text-gray-800 mb-2">
              Additional Comments
            </label>
            <textarea
              value={formData.comment}
              onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
              rows="4"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-purple-400 outline-none transition"
              placeholder="What did you like most? Suggestions for the course..."
            />
          </div>
          
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl w-full shadow transition transform active:scale-95"
          >
            Submit Evaluation ⭐
          </button>
        </form>
      </div>
      
      {showToast && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-5 py-2.5 rounded-full text-sm shadow-lg z-50 animate-slideUp">
          Course evaluation recorded! Thanks for your input.
        </div>
      )}
    </div>
  );
};

export default EvaluationForm;
