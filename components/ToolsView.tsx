
import React, { useState, useCallback } from 'react';
import { InputForm } from './InputForm';
import { ResultDisplay } from './ResultDisplay';
import { Loader } from './Loader';
import { ErrorAlert } from './ErrorAlert';
import { runAutomation, parseNewsReport } from '../services/geminiService';
import { type ParsedArticle } from '../types';
import { DEFAULT_URLS } from '../constants';
import GeminiFeatures from './features/GeminiFeatures';

export const ToolsView: React.FC = () => {
  const [sourceUrls] = useState<string>(DEFAULT_URLS);
  const [result, setResult] = useState<ParsedArticle[] | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const responseText = await runAutomation();
      const parsedResult = parseNewsReport(responseText);

      if (parsedResult.length === 0) {
        throw new Error("The model returned an unexpected format. Please try again.");
      }

      setResult(parsedResult);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to generate report. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="p-5 pb-20 space-y-8 animate-fade-in">
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Automated Fashion News Desk
          </h2>
          <div className="space-y-6">
            <InputForm
              sourceUrls={sourceUrls}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
            
            <div className="space-y-6">
               {error && <ErrorAlert message={error} />}
               {isLoading && <Loader />}
               {result && <ResultDisplay result={result} />}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Gemini Creative Suite
          </h2>
          <GeminiFeatures />
        </div>
    </div>
  );
};
