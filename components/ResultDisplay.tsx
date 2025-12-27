
import React, { useState, useEffect } from 'react';
import { type ParsedArticle } from '../types';
import { generateImage } from '../services/geminiService';

const DEFAULT_FASHION_PLACEHOLDER = 'https://images.unsplash.com/photo-1512496015851-a90137ba0a43?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

// Sub-component for a single article with its own thumbnail generation logic
const ArticleCard: React.FC<{ article: ParsedArticle }> = ({ article }) => {
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  useEffect(() => {
    const generateThumbnail = async () => {
      if (!article.thumbnailTopic?.trim()) {
        return; // Don't generate if topic is empty
      }
      setIsGenerating(true);
      setGenerationError(null);
      setThumbnailUrl(null);
      try {
        const url = await generateImage(article.thumbnailTopic);
        setThumbnailUrl(url);
      } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'Unknown error';
        setGenerationError(errorMessage);
        console.error("Thumbnail generation failed for topic:", article.thumbnailTopic, e);
      } finally {
        setIsGenerating(false);
      }
    };

    generateThumbnail();
  }, [article.thumbnailTopic]);

  const Thumbnail = () => (
    <div className="w-full aspect-video bg-gray-100 rounded-xl flex items-center justify-center overflow-hidden mb-4 border border-gray-200">
      {isGenerating && (
        <div className="flex flex-col items-center">
          <div className="w-8 h-8 border-2 border-t-blue-500 border-gray-300 rounded-full animate-spin"></div>
          <p className="text-xs text-gray-500 mt-2">Creating visual...</p>
        </div>
      )}
      {thumbnailUrl && !isGenerating && (
        <img src={thumbnailUrl} alt={article.thumbnailTopic} className="w-full h-full object-cover" />
      )}
      {!thumbnailUrl && !isGenerating && (
         <img src={DEFAULT_FASHION_PLACEHOLDER} alt="Fashion placeholder" className="w-full h-full object-cover" />
      )}
    </div>
  );

  return (
    <article className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
      <Thumbnail />
      <div className="space-y-4">
        <header>
          <h4 className="text-lg font-bold text-gray-900 flex items-start">
            <span className="mr-3 mt-1 text-xl">👗</span>
            <span>{article.title}</span>
          </h4>
        </header>
        
        <section>
            <h5 className="font-semibold text-blue-600 flex items-center gap-x-2 text-sm"><span className="text-base">💎</span>Intro</h5>
            <p className="text-sm text-gray-600 mt-1 pl-6 leading-relaxed">{article.intro}</p>
        </section>
        
        <section>
            <h5 className="font-semibold text-blue-600 flex items-center gap-x-2 text-sm"><span className="text-base">✍️</span>Style Notes</h5>
            <div className="space-y-2 mt-1 pl-6 text-sm text-gray-600 leading-relaxed">
                {article.fullArticle.map((p, pIndex) => (
                    <p key={pIndex}>{p}</p>
                ))}
            </div>
        </section>
        
        <footer className="pt-4 border-t border-gray-100 text-xs space-y-3">
           <div className="flex items-start gap-x-2 text-gray-500">
               <span className="text-sm">🔗</span>
               <span className="flex-shrink-0 font-medium">Source:</span>
               <a href={article.sourceCredit} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:underline truncate" title={article.sourceCredit}>
                   {article.sourceCredit}
               </a>
           </div>
           <div className="flex items-center gap-x-2 text-gray-500 flex-wrap">
               <span className="text-sm">🏷️</span>
               <span className="font-medium">Key Looks:</span>
               {article.seoTags.map(tag => (
                   <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs">{tag}</span>
               ))}
           </div>
        </footer>
      </div>
    </article>
  );
};


interface ResultDisplayProps {
  result: ParsedArticle[];
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  if (!result || result.length === 0) {
    return (
        <div className="bg-white rounded-2xl p-6 h-full flex items-center justify-center border border-gray-100">
          <p className="text-gray-400">No content generated yet.</p>
        </div>
    );
  }
  
  return (
    <div className="bg-transparent space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900">Generated Reports</h3>
        <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded-full">{result.length} Articles</span>
      </div>
      <div className="space-y-6">
        {result.map((item, index) => (
          <ArticleCard key={index} article={item} />
        ))}
      </div>
    </div>
  );
};
