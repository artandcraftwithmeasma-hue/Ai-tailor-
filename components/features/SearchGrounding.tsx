import React, { useState, useEffect } from 'react';
import { groundedSearch } from '../../services/geminiService';

interface SearchResult {
    text: string;
    sources: { uri: string, title: string }[];
}

const SearchGrounding: React.FC = () => {
    const [query, setQuery] = useState('Who won the latest F1 race?');
    const [result, setResult] = useState<SearchResult | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isCopied, setIsCopied] = useState(false);
    const [displayedSources, setDisplayedSources] = useState<{ uri: string, title: string }[]>([]);

    useEffect(() => {
        if (result?.sources && result.sources.length > 0) {
            setDisplayedSources([]); // Reset on new result
            const timer = setTimeout(() => {
                result.sources.forEach((source, index) => {
                    setTimeout(() => {
                        setDisplayedSources(prev => [...prev, source]);
                    }, index * 100);
                });
            }, 100);
            return () => clearTimeout(timer);
        }
    }, [result]);

    const handleSearch = async () => {
        if (!query.trim()) return;
        setIsLoading(true);
        setError(null);
        setResult(null);
        setDisplayedSources([]);
        setIsCopied(false);

        try {
            const searchResult = await groundedSearch(query);
            setResult(searchResult);
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = () => {
        if (!result?.text || isCopied) return;
        navigator.clipboard.writeText(result.text).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        }).catch(err => {
            console.error('Failed to copy text: ', err);
        });
    };

    return (
        <div className="space-y-4">
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSearch()}
                className="block w-full bg-gray-900/50 border-gray-700 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200 p-3"
                placeholder="Ask a question..."
            />
            <button
                onClick={handleSearch}
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 disabled:bg-indigo-400 disabled:cursor-not-allowed"
            >
                {isLoading ? 'Searching...' : 'Ask'}
            </button>

            {error && <p className="text-sm text-red-400">Error: {error}</p>}
            
            {isLoading && (
                 <div className="pt-4 space-y-4">
                    {/* Skeleton for main answer */}
                    <div className="space-y-2">
                        <div className="bg-gray-700/50 h-4 w-full rounded animate-pulse"></div>
                        <div className="bg-gray-700/50 h-4 w-5/6 rounded animate-pulse"></div>
                    </div>
                    {/* Skeleton for sources */}
                    <div className="space-y-2 pt-2">
                         <div className="bg-gray-700/50 h-3 w-1/4 rounded animate-pulse"></div>
                         <div className="bg-gray-700/50 h-4 w-3/4 rounded animate-pulse"></div>
                         <div className="bg-gray-700/50 h-4 w-4/5 rounded animate-pulse"></div>
                    </div>
                </div>
            )}
            
            {result && !isLoading && (
                <div className="mt-4 space-y-4 text-sm">
                    <div className="p-4 bg-gray-900/50 rounded-md relative group">
                        <button 
                            onClick={handleCopy}
                            disabled={isCopied}
                            className="absolute top-2 right-2 p-1.5 bg-gray-700/50 text-gray-300 rounded-md opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity hover:bg-gray-600 disabled:cursor-not-allowed"
                            aria-label="Copy answer to clipboard"
                            title={isCopied ? "Copied!" : "Copy"}
                        >
                            {isCopied ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                                </svg>
                            )}
                        </button>
                        <p className="text-gray-200 whitespace-pre-wrap pr-12">{result.text}</p>
                    </div>
                    {result.sources.length > 0 && (
                        <div>
                            <h4 className="font-semibold text-gray-400">Sources:</h4>
                            <ul className="list-disc list-inside mt-2 space-y-1">
                                {displayedSources.map((source, index) => (
                                    <li key={index}>
                                        <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:underline truncate">
                                            {source.title || source.uri}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SearchGrounding;