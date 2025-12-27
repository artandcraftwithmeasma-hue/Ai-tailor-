
import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-800 rounded-lg p-6 h-full min-h-[200px]">
      <div className="w-12 h-12 border-4 border-t-indigo-500 border-gray-600 rounded-full animate-spin"></div>
      <p className="mt-4 text-lg text-gray-300">Gemini is analyzing...</p>
      <p className="text-sm text-gray-500">This may take a moment.</p>
    </div>
  );
};
