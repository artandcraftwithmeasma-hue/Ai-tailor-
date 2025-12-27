
import React from 'react';

interface InputFormProps {
  sourceUrls: string;
  onSubmit: () => void;
  isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({
  sourceUrls,
  onSubmit,
  isLoading,
}) => {
  return (
    <div className="bg-white rounded-2xl p-6 space-y-6 shadow-sm border border-gray-100">
      <div>
        <label htmlFor="source-urls" className="block text-sm font-semibold text-gray-700 mb-2">
          Monitored Sources
        </label>
        <textarea
          id="source-urls"
          rows={3}
          className="block w-full bg-gray-50 border-gray-200 rounded-xl shadow-sm text-sm text-gray-600 p-3 cursor-default focus:ring-blue-500 focus:border-blue-500"
          value={sourceUrls}
          readOnly
        />
        <p className="mt-2 text-xs text-gray-400">The agent will scan these sites for the latest trends.</p>
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={isLoading}
        className="w-full inline-flex items-center justify-center px-6 py-3.5 border border-transparent text-sm font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-300 disabled:cursor-not-allowed transition-colors shadow-lg shadow-blue-600/20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="-ml-1 mr-2 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
          <path d="M10 3a.75.75 0 01.75.75V10h4.25a.75.75 0 010 1.5H10.75V16a.75.75 0 01-1.5 0v-4.25H5a.75.75 0 010-1.5h4.25V3.75A.75.75 0 0110 3z" />
          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1.93-3.03a.75.75 0 011.05-1.05l3.5 3.5a.75.75 0 01-1.05 1.05l-3.5-3.5z" clipRule="evenodd" />
          <path d="M10 2.5a.75.75 0 01.75.75v.01a.75.75 0 01-1.5 0v-.01A.75.75 0 0110 2.5zM10 15a.75.75 0 01.75.75v.01a.75.75 0 01-1.5 0v-.01A.75.75 0 0110 15zM4.03 8.03a.75.75 0 011.05-1.05l1.47 1.47a.75.75 0 01-1.05 1.05L4.03 8.03zm9.9 0a.75.75 0 011.05 1.05l-1.47 1.47a.75.75 0 01-1.05-1.05l1.47-1.47zM8.03 4.03a.75.75 0 011.05 0l1.47 1.47a.75.75 0 01-1.05 1.05L8.03 4.03z" />
        </svg>
        {isLoading ? 'Generating...' : 'Generate Report'}
      </button>
    </div>
  );
};
