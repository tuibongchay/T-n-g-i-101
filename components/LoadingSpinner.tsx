
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 my-8">
      <div className="w-12 h-12 border-4 border-pink-400 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-pink-300 text-lg font-semibold animate-pulse">Crush đang suy nghĩ...</p>
    </div>
  );
};

export default LoadingSpinner;
