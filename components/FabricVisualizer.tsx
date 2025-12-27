
import React, { useState, useRef } from 'react';
import { editImage } from '../services/geminiService';
import { ErrorAlert } from './ErrorAlert';

interface FabricVisualizerProps {
  onBack: () => void;
}

export const FabricVisualizer: React.FC<FabricVisualizerProps> = ({ onBack }) => {
  const [selectedTemplate, setSelectedTemplate] = useState<number>(0);
  const [fabricDescription, setFabricDescription] = useState('');
  const [uploadedFabric, setUploadedFabric] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Customization State
  const [scale, setScale] = useState(100);
  const [rotation, setRotation] = useState(0);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const templates = [
    { id: 0, name: 'Shirt', icon: '👔', image: 'https://images.unsplash.com/photo-1620799140408-ed5341cd2431?w=600&q=80', prompt: 'A crisp button-down shirt' },
    { id: 1, name: 'Pant', icon: '👖', image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80', prompt: 'Formal trousers' },
    { id: 2, name: 'Kurta', icon: '👘', image: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=600&q=80', prompt: 'Traditional kurta' },
    { id: 3, name: 'Pajama', icon: '🩳', image: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&q=80', prompt: 'White pajama bottoms' },
    { id: 4, name: 'Coat', icon: '🧥', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', prompt: 'A winter coat' },
    { id: 5, name: 'Blazer', icon: '🕴️', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80', prompt: 'A formal blazer' },
    { id: 6, name: 'Jacket', icon: '🧥', image: 'https://images.unsplash.com/photo-1551028919-ac7675cf38bf?w=600&q=80', prompt: 'A casual jacket' },
    { id: 7, name: 'Jeans', icon: '👖', image: 'https://images.unsplash.com/photo-1542272617-08f086303294?w=600&q=80', prompt: 'Blue jeans' },
    { id: 8, name: 'Kurtis', icon: '👗', image: 'https://images.unsplash.com/photo-1583391733958-e026b1346316?w=600&q=80', prompt: 'Indian Kurti' },
    { id: 9, name: 'Lehenga', icon: '💃', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=600&q=80', prompt: 'Bridal Lehenga' },
    { id: 10, name: 'Sherwani', icon: '🤴', image: 'https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?w=600&q=80', prompt: 'Wedding Sherwani' },
    { id: 11, name: 'Jodhpuri', icon: '🎩', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80', prompt: 'Jodhpuri suit' },
    { id: 12, name: 'Modi Jacket', icon: '🦺', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', prompt: 'Nehru Jacket' },
    { id: 13, name: 'Basket', icon: '🧺', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80', prompt: 'Basket' },
    { id: 14, name: 'Custom', icon: '✨', image: 'https://images.unsplash.com/photo-1512496015851-a90137ba0a43?w=600&q=80', prompt: 'Custom garment' },
  ];

  const handleFabricUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = (ev) => {
            setUploadedFabric(ev.target?.result as string);
            setFabricDescription('Custom uploaded fabric pattern');
        };
        reader.readAsDataURL(e.target.files[0]);
    }
  };

  const convertUrlToBase64 = async (url: string): Promise<string> => {
    try {
        const response = await fetch(url);
        const blob = await response.blob();
        return new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(blob);
        });
    } catch (e) {
        throw new Error("Could not load template image due to CORS. Please try a different template or upload your own base image.");
    }
  };

  const handleGenerate = async () => {
    if (!fabricDescription && !uploadedFabric) return;
    
    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const template = templates[selectedTemplate];
      let base64Image = '';
      
      try {
          // In a real scenario, these URLs need to be proxied or hosted on the same domain
          // For demo, we attempt fetch, but if it fails, we warn.
          base64Image = await convertUrlToBase64(template.image);
      } catch (err) {
           console.warn("CORS block, using simulation.");
           // Fallback for demo: just use the uploaded fabric directly if available to show *something*
           // or throw error.
           throw new Error("Unable to access template image. Please try uploading a custom garment image.");
      }

      const visualDescription = uploadedFabric ? "the uploaded fabric pattern" : fabricDescription;
      const prompt = `Change the ${template.prompt} to be made of ${visualDescription}. Keep the shape, folds, lighting and realism exactly the same. High quality, photorealistic.`;
      
      // Note: The actual API call would ideally take the 'uploadedFabric' as a second image input for reference
      // Currently using text prompt or single image edit. 
      // For this demo, we simulate "applying" the uploaded fabric via text description if it was a real multi-modal edit.
      // Since editImage only takes one image + prompt, we rely on the prompt description.
      
      const result = await editImage(base64Image, prompt);
      setGeneratedImage(result);

    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#F5F7FB] min-h-screen relative z-50 animate-fade-in flex flex-col">
       {/* 1. Header */}
       <div className="bg-gradient-to-br from-indigo-500 to-violet-600 px-4 py-4 pb-8 rounded-b-[2rem] shadow-lg sticky top-0 z-40">
        <div className="flex items-center justify-between text-white mb-2">
          <button onClick={onBack} className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
             </svg>
          </button>
          <h1 className="text-lg font-bold tracking-wide">Fabric Visualizer</h1>
          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
             </svg>
          </button>
        </div>
      </div>

      <div className="flex-1 px-5 -mt-6 relative z-30 space-y-6 pb-24">
        
        {/* 2. Fabric Upload Section */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
             <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3">Upload Source Fabric</h2>
             <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-gray-300 rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 hover:border-indigo-400 transition-all min-h-[120px]"
             >
                 {uploadedFabric ? (
                     <div className="relative w-full h-32 rounded-lg overflow-hidden">
                         <img src={uploadedFabric} alt="Fabric" className="w-full h-full object-cover" />
                         <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                             <span className="text-white text-xs font-bold bg-black/50 px-3 py-1 rounded-full">Change Fabric</span>
                         </div>
                     </div>
                 ) : (
                     <div className="text-center">
                         <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-2">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                         </div>
                         <p className="text-sm font-bold text-gray-700">Upload Fabric Photo</p>
                         <p className="text-[10px] text-gray-500">Camera or Gallery</p>
                     </div>
                 )}
                 <input type="file" ref={fileInputRef} onChange={handleFabricUpload} className="hidden" accept="image/*" />
             </div>
             
             <div className="mt-3">
                 <p className="text-xs font-bold text-gray-500 mb-2 text-center">OR Describe It</p>
                 <input 
                    type="text" 
                    value={fabricDescription}
                    onChange={(e) => setFabricDescription(e.target.value)}
                    placeholder="E.g. Red silk with gold embroidery..."
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 transition-colors"
                 />
             </div>
        </div>

        {/* 3. Clothing Types Selection */}
        <div>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-3 px-1">Select Clothing Type</h2>
            <div className="grid grid-cols-4 gap-3">
                {templates.map((t, idx) => (
                    <div 
                        key={t.id}
                        onClick={() => setSelectedTemplate(idx)}
                        className={`flex flex-col items-center gap-1 cursor-pointer group`}
                    >
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-sm transition-all border-2 ${
                            selectedTemplate === idx 
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-indigo-200 scale-105' 
                            : 'bg-white text-gray-600 border-transparent hover:border-gray-200'
                        }`}>
                            {t.icon}
                        </div>
                        <span className={`text-[10px] font-bold ${selectedTemplate === idx ? 'text-indigo-600' : 'text-gray-500'}`}>{t.name}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* 4. Preview Section & Customization */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
             <div className="p-4 border-b border-gray-50 flex justify-between items-center">
                 <h2 className="text-sm font-bold text-gray-900">Preview</h2>
                 <div className="flex gap-2">
                     <button className="p-1.5 bg-gray-50 rounded-lg hover:bg-gray-100" title="Rotate"><svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg></button>
                     <button className="p-1.5 bg-gray-50 rounded-lg hover:bg-gray-100" title="Zoom"><svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" /></svg></button>
                 </div>
             </div>
             
             <div className="aspect-[3/4] bg-gray-100 relative flex items-center justify-center">
                 {isLoading ? (
                     <div className="flex flex-col items-center">
                         <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-3"></div>
                         <p className="text-xs font-bold text-indigo-600 animate-pulse">AI is stitching fabric...</p>
                     </div>
                 ) : generatedImage ? (
                     <img src={generatedImage} alt="Visualized" className="w-full h-full object-cover" />
                 ) : (
                     <img src={templates[selectedTemplate].image} alt="Template" className="w-full h-full object-cover opacity-80" />
                 )}
                 
                 {/* Overlay hint if not generated */}
                 {!generatedImage && !isLoading && (
                     <div className="absolute bottom-4 left-0 right-0 text-center">
                         <span className="bg-black/50 text-white text-[10px] font-bold px-3 py-1 rounded-full backdrop-blur-md">Original Template</span>
                     </div>
                 )}
             </div>

             {/* Customization Controls */}
             <div className="p-4 bg-gray-50 border-t border-gray-100 space-y-3">
                 <div>
                     <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase mb-1">
                         <span>Pattern Scale</span>
                         <span>{scale}%</span>
                     </div>
                     <input 
                        type="range" 
                        min="50" 
                        max="200" 
                        value={scale} 
                        onChange={(e) => setScale(Number(e.target.value))}
                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                     />
                 </div>
                 <div>
                     <div className="flex justify-between text-[10px] font-bold text-gray-500 uppercase mb-1">
                         <span>Rotation</span>
                         <span>{rotation}°</span>
                     </div>
                     <input 
                        type="range" 
                        min="0" 
                        max="360" 
                        value={rotation} 
                        onChange={(e) => setRotation(Number(e.target.value))}
                        className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                     />
                 </div>
             </div>
        </div>

        {/* Generate Action */}
        <div className="flex gap-3 pt-2">
             <button 
                onClick={handleGenerate}
                disabled={isLoading || (!fabricDescription && !uploadedFabric)}
                className="flex-1 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
                {isLoading ? 'Processing...' : 'Apply Fabric'}
            </button>
            {generatedImage && (
                <button 
                    onClick={() => {
                        const link = document.createElement('a');
                        link.href = generatedImage;
                        link.download = 'Fabric_Preview.jpg';
                        link.click();
                    }}
                    className="w-14 flex items-center justify-center bg-white border border-gray-200 rounded-xl hover:bg-gray-50 text-gray-600"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4-4m0 0l-4 4m4-4v12" /></svg>
                </button>
            )}
        </div>

        {error && <ErrorAlert message={error} />}

      </div>
    </div>
  );
};
