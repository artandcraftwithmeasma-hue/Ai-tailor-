
import React, { useState } from 'react';

interface SocialPostCreatorProps {
  onBack: () => void;
}

export const SocialPostCreator: React.FC<SocialPostCreatorProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'Reels' | 'Posts' | 'Offers'>('Reels');

  const templates = [
    { id: 1, title: 'Summer Collection', type: 'Reel', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80' },
    { id: 2, title: 'Wedding Special', type: 'Reel', image: 'https://images.unsplash.com/photo-1549488497-2195df4a7065?w=400&q=80' },
    { id: 3, title: 'Transformation', type: 'Before/After', image: 'https://images.unsplash.com/photo-1552873822-969476292370?w=400&q=80' },
    { id: 4, title: 'Flash Sale', type: 'Offer', image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=400&q=80' },
  ];

  return (
    <div className="bg-[#F5F7FB] min-h-screen relative z-50 animate-fade-in">
       {/* Header */}
       <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-4 flex items-center justify-between sticky top-0 z-40">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg font-bold text-gray-900">Tailor Post Creator</h1>
        <button className="text-blue-600 font-medium text-sm">My Drafts</button>
      </div>

      <div className="p-5 space-y-6">
        {/* Banner */}
        <div className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl p-6 text-white shadow-lg shadow-pink-500/20">
            <h2 className="text-xl font-bold mb-1">Boost Your Reach 🚀</h2>
            <p className="text-pink-100 text-sm">Create professional ads for Instagram & Facebook in seconds.</p>
        </div>

        {/* Tabs */}
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100">
            {['Reels', 'Posts', 'Offers'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab as any)}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
                        activeTab === tab 
                        ? 'bg-gray-900 text-white shadow-md' 
                        : 'text-gray-500 hover:bg-gray-50'
                    }`}
                >
                    {tab}
                </button>
            ))}
        </div>

        {/* Templates Grid */}
        <div>
            <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900">Trending Templates</h3>
                <span className="text-xs text-blue-600 font-medium">View All</span>
            </div>
            <div className="grid grid-cols-2 gap-4">
                {templates.map((t) => (
                    <div key={t.id} className="group relative bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 aspect-[9/16] cursor-pointer">
                        <img src={t.image} alt={t.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-3">
                            <span className="text-[10px] bg-white/20 backdrop-blur-md text-white px-2 py-0.5 rounded-full w-fit mb-1">{t.type}</span>
                            <h4 className="text-white font-bold text-sm">{t.title}</h4>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 backdrop-blur-[2px]">
                            <button className="bg-white text-gray-900 px-4 py-2 rounded-full font-bold text-xs shadow-lg transform scale-90 group-hover:scale-100 transition-transform">Use Template</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* AI Caption Generator */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <h3 className="font-bold text-gray-900 flex items-center gap-2">
                <span className="text-xl">✨</span> AI Caption Writer
            </h3>
            <textarea 
                className="w-full bg-gray-50 border-gray-200 rounded-xl text-sm p-3 focus:ring-blue-500 focus:border-blue-500" 
                rows={3} 
                placeholder="Describe your dress (e.g. Red velvet lehenga with gold embroidery)..."
            ></textarea>
            <button className="w-full py-2.5 bg-gray-900 text-white font-medium rounded-xl text-sm hover:bg-gray-800 transition-colors">
                Generate Captions & Hashtags
            </button>
        </div>

      </div>
    </div>
  );
};
