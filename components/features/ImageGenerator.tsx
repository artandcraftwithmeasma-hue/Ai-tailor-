
import React, { useState } from 'react';
import { generateImage } from '../../services/geminiService';
import { ErrorAlert } from '../ErrorAlert';

interface ImageGeneratorProps {
  onSendToEditor: (imageUrl: string) => void;
}

const ImageGenerator: React.FC<ImageGeneratorProps> = ({ onSendToEditor }) => {
  const [prompt, setPrompt] = useState('A majestic lion wearing a crown, studio lighting');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const generatedImageUrl = await generateImage(prompt);
      setImageUrl(generatedImageUrl);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Image generation failed: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEditClick = () => {
    if(imageUrl) {
      onSendToEditor(imageUrl);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor="image-prompt" className="block text-sm font-medium text-gray-300 mb-2">
          Image Prompt
        </label>
        <textarea
          id="image-prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="block w-full bg-gray-900/50 border-gray-700 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200 p-3 h-24"
          placeholder="Enter a prompt for image generation..."
        />
      </div>
      <button
        onClick={handleGenerate}
        disabled={isLoading}
        className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 disabled:bg-indigo-400 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Generating...' : 'Generate Image'}
      </button>

      {error && <ErrorAlert message={error} />}
      
      <div className="mt-4 w-full aspect-square bg-gray-900/50 rounded-md flex items-center justify-center overflow-hidden">
        {isLoading && (
            <div className="flex flex-col items-center">
                <div className="w-8 h-8 border-2 border-t-indigo-500 border-gray-600 rounded-full animate-spin"></div>
                <p className="text-xs text-gray-400 mt-2">Generating image...</p>
            </div>
        )}
        {imageUrl && !isLoading && (
          <img 
            src={imageUrl} 
            alt={prompt}
            className="rounded-md object-contain max-w-full max-h-full" 
          />
        )}
        {!imageUrl && !isLoading && !error && (
            <div className="text-center text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-xs mt-1">Image will appear here</p>
            </div>
        )}
      </div>
      
      {imageUrl && !isLoading && (
        <button onClick={handleEditClick} className="w-full text-sm text-center py-2 bg-gray-700 hover:bg-gray-600 rounded-md transition-colors flex items-center justify-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M17.414 2.586a2 2 0 00-2.828 0L7 10.172V13h2.828l7.586-7.586a2 2 0 000-2.828z" />
              <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4a1 1 0 010 2H4v10h10v-4a1 1 0 112 0v4a2 2 0 01-2 2H4a2 2 0 01-2-2V6z" clipRule="evenodd" />
            </svg>
            Edit Image
        </button>
      )}

    </div>
  );
};

export default ImageGenerator;