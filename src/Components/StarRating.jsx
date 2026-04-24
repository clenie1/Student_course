// components/StarRating.jsx
import React from 'react';

const StarRating = ({ rating, onRatingChange }) => {
  return (
    <div className="flex gap-2">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onClick={() => onRatingChange(star)}
          className="focus:outline-none transform transition hover:scale-110"
        >
          <span
            className={`text-3xl ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
          >
            ★
          </span>
        </button>
      ))}
    </div>
  );
};

export default StarRating;