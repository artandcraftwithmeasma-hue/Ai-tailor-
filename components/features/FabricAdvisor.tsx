import React, { useState } from 'react';
import { getFabricAdvice } from '../../services/geminiService';
import { ErrorAlert } from '../ErrorAlert';

const FabricAdvisor: React.FC = () => {
  const [prompt, setPrompt] = useState('A light and breathable summer dress');
  const [result, setResult] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await getFabricAdvice(prompt);
      setResult(response);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="block w-full bg-gray-900/50 border-gray-700 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200 p-3 h-24"
        placeholder="Describe the clothing you're designing..."
      />
      <button
        onClick={handleSubmit}
        disabled={isLoading}
        className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 disabled:bg-indigo-400 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Advising...' : 'Get Fabric Advice'}
      </button>

      {error && <ErrorAlert message={error} />}
      
      {(isLoading || result) && (
          <div className="mt-4 p-3 h-48 bg-gray-900/50 rounded-md overflow-y-auto">
              {isLoading && <p className="text-gray-400">Consulting fabric library...</p>}
              {result && !isLoading && <p className="text-gray-200 text-sm whitespace-pre-wrap">{result}</p>}
          </div>
      )}
    </div>
  );
};

export default FabricAdvisor;
