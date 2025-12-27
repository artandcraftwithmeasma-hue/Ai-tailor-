
import React, { useState, useEffect } from 'react';
import { generateImage } from '../services/geminiService';
import { ErrorAlert } from './ErrorAlert';

interface AppIconGeneratorProps {
  onBack: () => void;
}

type AssetType = 'icon' | 'feature' | 'mockup';
type DeviceType = 'phone' | 'tablet';

const MOCKUP_TEMPLATES = {
    analytics: {
        label: "Analytics Dashboard",
        desc: "high-quality app screenshot mockup. Style: blue-purple gradient, modern, clean UI. Show cards for: Active Orders, Pending, Revenue, Customers. Include a simple line chart and bar chart below the cards. Add caption on top: “Smart Analytics to Grow Your Tailor Shop”."
    },
    new_order: {
        label: "New Order Screen",
        desc: "screenshot showing New Order page: Measurement fields, delivery date selector, customer name. Caption: “Create Orders in Seconds”."
    },
    chat: {
        label: "Customer Chat",
        desc: "app screenshot mockup showing customer chat. Clean white background, simple bubbles. Caption: “Easy Customer Messaging”."
    },
    profile: {
        label: "Profile & Settings",
        desc: "mockup of profile screen. Show settings, subscription, upgrade to PRO. Caption: “Manage Your Tailor Profile”."
    },
    auto_measure: {
        label: "Auto Measurement",
        desc: "screenshot mockup showing Auto Measurement tool. Large camera icon, blue gradient style. Caption: “AI Auto Measurement – Accurate Sizes From One Photo”."
    },
    tools: {
        label: "Smart Tools Menu",
        desc: "screenshot mockup showing Smart Tools screen: Auto Measurement (blue icon), Tailor Post Creator (pink icon), AI Brand Logo (purple icon). Same soft card style as AI Studio. Caption: “Smart Tools for Tailors”."
    }
};

export const AppIconGenerator: React.FC<AppIconGeneratorProps> = ({ onBack }) => {
  const [assetType, setAssetType] = useState<AssetType>('icon');
  const [deviceType, setDeviceType] = useState<DeviceType>('phone');
  const [selectedTemplate, setSelectedTemplate] = useState<string>('analytics');
  
  const iconPrompt = "Create a clean, modern ball icon in flat vector style. The ball should be perfectly round with smooth edges. Use a soft blue-purple gradient with gentle highlights. Add a subtle shadow below the ball for depth. Style: minimal, glossy, high-quality app icon design. Background: transparent. Output size: 1024×1024 PNG.";
  const featurePrompt = "Create a Google Play Store Feature Graphic for “AI Tailor Fit”. Size: 1024×500. Theme: clean, bright, gradient blue-purple background. Include modern AI elements: glowing grid, soft particles, stitching line waves. Include graphics of: measurement tape, camera, tailor tools. Add headline text: “AI Tailor Fit – Smart Tailoring for Everyone”. Make text large, bold, and easy to read. Minimal, premium layout.";

  const [prompt, setPrompt] = useState(iconPrompt);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Update prompt when template or device changes (only for mockups)
  useEffect(() => {
    if (assetType === 'mockup') {
        const template = MOCKUP_TEMPLATES[selectedTemplate as keyof typeof MOCKUP_TEMPLATES];
        const resolution = deviceType === 'phone' ? '1280x720' : '1920x1080';
        const deviceContext = deviceType === 'phone' ? 'mobile app' : 'tablet app';
        
        setPrompt(`Create a ${resolution} ${deviceContext} ${template.desc} Keep UI clean, centered, and readable.`);
    }
  }, [assetType, deviceType, selectedTemplate]);

  const handleAssetTypeChange = (type: AssetType) => {
      setAssetType(type);
      if (type === 'icon') setPrompt(iconPrompt);
      else if (type === 'feature') setPrompt(featurePrompt);
      // For mockup, the useEffect will trigger and set the prompt
      
      setImageUrl(null);
  };

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    // feature and mockup use 16:9 (approx for 1024x500 and 1280x720/1920x1080)
    const aspectRatio = assetType === 'icon' ? '1:1' : '16:9';

    try {
      const result = await generateImage(prompt, aspectRatio);
      setImageUrl(result);
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    if (imageUrl) {
      const link = document.createElement('a');
      link.href = imageUrl;
      let filename = 'AI_Tailor_Asset.jpg';
      if (assetType === 'icon') filename = 'AI_Tailor_Fit_Icon.jpg';
      if (assetType === 'feature') filename = 'AI_Tailor_Feature_Graphic.jpg';
      if (assetType === 'mockup') filename = `AI_Tailor_${selectedTemplate}_${deviceType}.jpg`;
      
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="bg-[#F5F7FB] min-h-screen relative z-50 animate-fade-in flex flex-col">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 px-4 py-4 flex items-center justify-between sticky top-0 z-40">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg font-bold text-gray-900">Brand Studio</h1>
        <div className="w-8"></div>
      </div>

      <div className="flex-1 p-5 space-y-6">
        
        <div className="text-center space-y-2 mb-6">
            <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">AI Brand Assets</h2>
            <p className="text-sm text-gray-500 max-w-xs mx-auto">Generate professional app icons, graphics & mockups.</p>
        </div>

        {/* Asset Type Selector */}
        <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-100 flex overflow-x-auto no-scrollbar">
            <button 
                onClick={() => handleAssetTypeChange('icon')}
                className={`flex-1 min-w-[100px] py-2.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap px-2 ${assetType === 'icon' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
            >
                Icon (1024px)
            </button>
            <button 
                onClick={() => handleAssetTypeChange('feature')}
                className={`flex-1 min-w-[100px] py-2.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap px-2 ${assetType === 'feature' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
            >
                Feature Graphic
            </button>
            <button 
                onClick={() => handleAssetTypeChange('mockup')}
                className={`flex-1 min-w-[100px] py-2.5 text-xs font-bold rounded-lg transition-all whitespace-nowrap px-2 ${assetType === 'mockup' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-500 hover:bg-gray-50'}`}
            >
                UI Mockup
            </button>
        </div>

        {/* Mockup Specific Controls */}
        {assetType === 'mockup' && (
            <div className="space-y-4 animate-fade-in">
                {/* Device Selector */}
                <div className="flex items-center justify-between bg-white px-4 py-3 rounded-xl border border-gray-100 shadow-sm">
                    <span className="text-xs font-bold text-gray-500 uppercase">Device</span>
                    <div className="flex bg-gray-100 p-0.5 rounded-lg">
                        <button 
                            onClick={() => setDeviceType('phone')}
                            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${deviceType === 'phone' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}
                        >
                            Phone (HD)
                        </button>
                        <button 
                            onClick={() => setDeviceType('tablet')}
                            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-all ${deviceType === 'tablet' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500'}`}
                        >
                            Tablet (FHD)
                        </button>
                    </div>
                </div>

                {/* Templates Grid */}
                <div>
                     <span className="text-xs font-bold text-gray-500 uppercase ml-1 mb-2 block">Select Template</span>
                     <div className="grid grid-cols-2 gap-2">
                         {Object.entries(MOCKUP_TEMPLATES).map(([key, template]) => (
                             <button
                                key={key}
                                onClick={() => setSelectedTemplate(key)}
                                className={`text-left p-3 rounded-xl border text-xs font-medium transition-all ${selectedTemplate === key ? 'bg-blue-50 border-blue-200 text-blue-700' : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'}`}
                             >
                                 {template.label}
                             </button>
                         ))}
                     </div>
                </div>
            </div>
        )}

        {/* Prompt Area */}
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide mb-2 block">
                {assetType === 'icon' ? 'Icon Description' : assetType === 'feature' ? 'Graphic Description' : 'Mockup Details'}
            </label>
            <textarea 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-gray-50 border-gray-200 rounded-xl text-sm p-3 focus:ring-indigo-500 focus:border-indigo-500 h-32 leading-relaxed"
                placeholder="Describe your asset..."
            ></textarea>
        </div>

        {/* Action Button */}
        <button
            onClick={handleGenerate}
            disabled={isLoading}
            className="w-full py-4 bg-gray-900 text-white font-bold rounded-xl shadow-lg shadow-gray-900/20 hover:bg-black transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
            {isLoading ? (
                <>
                   <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                   <span>Generating {assetType === 'mockup' ? selectedTemplate : assetType}...</span>
                </>
            ) : (
                <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                    </svg>
                    <span>Generate Asset</span>
                </>
            )}
        </button>

        {error && <ErrorAlert message={error} />}

        {/* Result Area */}
        <div className="mt-8 flex flex-col items-center">
             <div className={`bg-white rounded-[24px] shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 flex items-center justify-center overflow-hidden relative transition-all duration-300 ${assetType === 'icon' ? 'w-64 h-64 rounded-[40px]' : 'w-full aspect-video rounded-xl'}`}>
                {isLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-50/50 backdrop-blur-sm z-10">
                         <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                         <p className="text-xs font-bold text-indigo-600 animate-pulse">Rendering...</p>
                    </div>
                )}
                
                {imageUrl ? (
                    <img src={imageUrl} alt="Generated Asset" className="w-full h-full object-cover" />
                ) : (
                    <div className="text-center p-6 opacity-30">
                        <svg className="w-12 h-12 mx-auto mb-2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                        <p className="text-sm font-medium">Asset Preview</p>
                        <p className="text-xs">
                            {assetType === 'icon' ? '1024 x 1024' : 
                             assetType === 'mockup' ? (deviceType === 'phone' ? '1280 x 720' : '1920 x 1080') : 
                             '1024 x 500'}
                        </p>
                    </div>
                )}
             </div>

             {imageUrl && (
                 <div className="mt-6 flex gap-4 w-full max-w-xs">
                     <button onClick={handleDownload} className="flex-1 bg-white border border-gray-200 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-50 transition-colors shadow-sm flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4-4m0 0l-4 4m4-4v12" /></svg>
                        Download
                     </button>
                     <button className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/30">
                        Use Asset
                     </button>
                 </div>
             )}
        </div>
      </div>
    </div>
  );
};
