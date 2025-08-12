import React from 'react';

export const ActiveIcon = ({ size = 11, color = '#10B981' }) => {
  return (
    <div className="relative inline-flex">
      <svg
        width={size}
        height={size}
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg">
        {/* White border */}
        <circle
          cx="6"
          cy="6"
          r="5.5"
          fill="white"
          stroke="white"
          strokeWidth="1"
        />
        {/* Green dot */}
        <circle cx="6" cy="6" r="4" fill={color} />
      </svg>
    </div>
  );
};

export default ActiveIcon;
