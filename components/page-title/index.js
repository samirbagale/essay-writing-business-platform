import React from 'react';

const PageTitle = ({ title, subtitle }) => {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
      <p className="text-gray-600 mt-1">{subtitle}</p>
    </div>
  );
};

export default PageTitle;
