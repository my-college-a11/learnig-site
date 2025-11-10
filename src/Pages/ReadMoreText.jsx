import React, { useState } from 'react';

const ReadMoreText = ({ children, limit = 120 }) => { // limit ko 120 characters par set kiya gaya hai
  const [isExpanded, setIsExpanded] = useState(false);
  const text = children;

  // Agar text limit se chota hai, to poora text dikhao
  if (text.length <= limit) {
    return <p className="text-gray-600 text-sm leading-relaxed">{text}</p>;
  }

  // Text slice or show full text
  const resultText = isExpanded ? text : text.slice(0, limit) + '...';

  return (
    <p className="text-gray-600 text-sm leading-relaxed">
      {resultText}{' '}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-teal-500 hover:text-teal-700 font-semibold focus:outline-none transition-colors duration-200"
      >
        {isExpanded ? 'Read less' : 'Read more'}
      </button>
    </p>
  );
};

export default ReadMoreText;