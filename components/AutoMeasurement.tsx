
import React, { useState, useEffect } from 'react';

interface AutoMeasurementProps {
  onBack: () => void;
  onApply: (measurements: any) => void;
}

export const AutoMeasurement: React.FC<AutoMeasurementProps> = ({ onBack, onApply }) => {
  const [step, setStep] = useState<'upload' | 'scanning' | 'results'>('upload');
  const [image, setImage] = useState<string | null>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImage(ev.target?.result as string);
        setStep('scanning');
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  useEffect(() => {
    if (step === 'scanning') {
      const timer = setTimeout(() => {
        setStep('results');
      }, 3000); // 3 second fake scan
      return () => clearTimeout(timer);
    }
  }, [step]);

  const mockMeasurements = {
    height: "5' 8\"",
    shoulder: "18.5",
    chest: "40.0",
    waist: "32.0",
    hips: "38.5",
    sleeve: "25.0",
    neck: "15.5",
    inseam: "32.0"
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
        <h1 className="text-lg font-bold text-gray-900">AI Auto Measurement</h1>
        <div className="w-8"></div> {/* Spacer */}
      </div>

      <div className="flex-1 p-5 flex flex-col">
        
        {step === 'upload' && (
          <div className="flex-1 flex flex-col items-center justify-center space-y-8">
            <div className="text-center space-y-2">
              <div className="w-20 h-20 bg-blue-100 text-blue-600 rounded-3xl mx-auto flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Scan Customer</h2>
              <p className="text-gray-500 max-w-xs mx-auto">Upload a full-body photo. Our AI will detect 20+ measurement points instantly.</p>
            </div>

            <label className="w-full max-w-sm aspect-[3/4] border-2 border-dashed border-gray-300 rounded-3xl flex flex-col items-center justify-center bg-white cursor-pointer hover:border-blue-500 hover:bg-blue-50 transition-all group relative overflow-hidden">
                <input type="file" className="hidden" accept="image/*" onChange={handleUpload} />
                <div className="z-10 flex flex-col items-center space-y-3">
                   <div className="p-4 bg-gray-100 rounded-full group-hover:bg-blue-100 transition-colors">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400 group-hover:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                     </svg>
                   </div>
                   <span className="font-semibold text-gray-500 group-hover:text-blue-600">Tap to Upload Photo</span>
                </div>
                {/* Decorative grid lines */}
                <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(0deg,transparent_24%,#000_25%,#000_26%,transparent_27%,transparent_74%,#000_75%,#000_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,#000_25%,#000_26%,transparent_27%,transparent_74%,#000_75%,#000_76%,transparent_77%,transparent)] bg-[length:50px_50px]"></div>
            </label>
          </div>
        )}

        {step === 'scanning' && image && (
          <div className="flex-1 flex flex-col items-center justify-center relative overflow-hidden rounded-3xl bg-black">
             <img src={image} alt="Scanning" className="absolute inset-0 w-full h-full object-cover opacity-60" />
             
             {/* Scanning Line Animation */}
             <div className="absolute top-0 left-0 w-full h-1 bg-blue-500 shadow-[0_0_30px_10px_rgba(59,130,246,0.8)] animate-[scan_2s_ease-in-out_infinite] z-20"></div>
             
             {/* Overlay UI */}
             <div className="relative z-30 text-center space-y-4">
                <div className="w-16 h-16 border-4 border-t-blue-500 border-r-blue-500 border-b-transparent border-l-transparent rounded-full animate-spin mx-auto"></div>
                <h3 className="text-white font-bold text-xl tracking-wide">Analyzing Body Points...</h3>
                <p className="text-blue-300 text-sm">Detecting posture & dimensions</p>
             </div>

             {/* HUD elements */}
             <div className="absolute top-10 left-10 w-8 h-8 border-t-2 border-l-2 border-white/50"></div>
             <div className="absolute top-10 right-10 w-8 h-8 border-t-2 border-r-2 border-white/50"></div>
             <div className="absolute bottom-10 left-10 w-8 h-8 border-b-2 border-l-2 border-white/50"></div>
             <div className="absolute bottom-10 right-10 w-8 h-8 border-b-2 border-r-2 border-white/50"></div>
          </div>
        )}

        {step === 'results' && (
           <div className="space-y-6">
              <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden relative">
                      {image && <img src={image} className="w-full h-full object-cover" alt="Subject" />}
                  </div>
                  <div>
                      <h3 className="font-bold text-gray-900">Analysis Complete</h3>
                      <p className="text-green-600 text-xs font-semibold flex items-center gap-1">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                          98% Accuracy Score
                      </p>
                  </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                 {Object.entries(mockMeasurements).map(([key, value]) => (
                     <div key={key} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
                         <span className="text-gray-500 capitalize text-sm">{key}</span>
                         <div className="flex items-baseline gap-1">
                             <span className="text-xl font-bold text-gray-900">{value}</span>
                             <span className="text-xs text-gray-400">in</span>
                         </div>
                     </div>
                 ))}
              </div>
              
              <div className="flex gap-3 pt-4">
                  <button onClick={() => setStep('upload')} className="flex-1 py-3.5 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors">
                      Retake
                  </button>
                  <button onClick={() => onApply(mockMeasurements)} className="flex-[2] py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 transition-all">
                      Apply to Order
                  </button>
              </div>
           </div>
        )}

      </div>
      
      <style>{`
        @keyframes scan {
            0% { top: 0%; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};
