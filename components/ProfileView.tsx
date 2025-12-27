
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

export const ProfileView: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  
  const [profile, setProfile] = useState({
    name: 'Asma',
    shopName: 'AI Tailor Fit Shop',
    location: 'Mumbai, India',
    phone: '+91 98765 43210',
    email: 'asma@aitailorfit.com',
    plan: 'PRO',
    services: 'Blouse, Suit, Lehenga, Gown, Alteration',
    deliveryTime: '3-5 Days',
    experience: '12 Years',
    teamCount: '4 Karigars',
    features: 'Pick & Drop, Urgent Delivery, Custom Designs',
    timings: '10:00 AM - 9:00 PM (Closed on Sunday)',
    paymentMethods: 'Cash, UPI, GPay',
    bio: 'Namaste! Welcome to AI Tailor Fit Shop. Hum provide karte hain best fitting aur finishing ke saath designer stitching services. Humara vada hai on-time delivery aur quality work. Ek baar seva ka mauka zaroor dein! ✨'
  });

  const [avatar, setAvatar] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => setAvatar(ev.target?.result as string);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSave = () => {
      setIsEditing(false);
      // Logic to save profile to backend would go here
  };

  const generateAiBio = async () => {
      if (!process.env.API_KEY) {
          alert("API Key missing");
          return;
      }
      setIsGeneratingBio(true);
      try {
          const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
          const prompt = `
            Create a professional and attractive Tailor Shop Bio/Description based on these details:
            Shop Name: ${profile.shopName}
            Owner: ${profile.name}
            Services: ${profile.services}
            Features: ${profile.features}
            
            Style Requirements:
            - Write in simple, clean Hinglish (Hindi + English mix).
            - Tone: Friendly, trustworthy, professional.
            - Highlight fitting quality, finishing, and on-time delivery.
            - Keep it short (max 3-4 sentences).
            - Add 1-2 matching emojis.
          `;
          
          const response = await ai.models.generateContent({
              model: 'gemini-2.5-flash',
              contents: prompt
          });
          
          if (response.text) {
              setProfile(prev => ({ ...prev, bio: response.text.trim() }));
          }
      } catch (error) {
          console.error("Bio generation failed", error);
          alert("Could not generate bio. Please try again.");
      } finally {
          setIsGeneratingBio(false);
      }
  };

  return (
    <div className="bg-[#F5F7FB] min-h-screen pb-24 animate-fade-in">
        {/* Header Section */}
        <div className="bg-white p-6 pb-8 rounded-b-[2.5rem] shadow-sm border-b border-gray-100 flex flex-col items-center relative z-10">
            <div className="w-full flex justify-between items-center mb-2">
                <button className="text-gray-400 hover:text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                    </svg>
                </button>
                <div className="flex gap-2">
                    {!isEditing ? (
                        <>
                            <button className="p-2 bg-gray-50 text-gray-600 rounded-full hover:bg-gray-100 transition-colors" title="Share Profile">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                </svg>
                            </button>
                            <button onClick={() => setIsEditing(true)} className="text-sm font-bold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg hover:bg-blue-100 transition-colors">
                                Edit Profile
                            </button>
                        </>
                    ) : (
                        <button onClick={handleSave} className="text-sm font-bold text-white bg-green-600 px-4 py-1.5 rounded-lg hover:bg-green-700 transition-colors shadow-lg shadow-green-500/30">
                            Save
                        </button>
                    )}
                </div>
            </div>

            <div className="relative mb-4">
                <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-blue-500 to-purple-600">
                    <div className="w-full h-full rounded-full border-4 border-white bg-gray-50 overflow-hidden flex items-center justify-center relative">
                        {avatar ? (
                            <img src={avatar} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-3xl font-bold text-gray-300">
                                {profile.name.charAt(0)}
                            </span>
                        )}
                        {isEditing && (
                            <div 
                                onClick={() => fileInputRef.current?.click()}
                                className="absolute inset-0 bg-black/30 flex items-center justify-center cursor-pointer hover:bg-black/40 transition-colors"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white opacity-80" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                        )}
                    </div>
                </div>
                <input type="file" ref={fileInputRef} onChange={handleAvatarChange} className="hidden" accept="image/*" />
            </div>
            
            {isEditing ? (
                <div className="w-full space-y-3 mt-2 px-8">
                    <input 
                        type="text" 
                        value={profile.name} 
                        onChange={(e) => setProfile({...profile, name: e.target.value})}
                        className="text-center w-full text-xl font-bold text-gray-900 border-b border-gray-300 focus:border-blue-500 outline-none pb-1 bg-transparent placeholder-gray-300"
                        placeholder="Owner Name"
                    />
                    <input 
                        type="text" 
                        value={profile.shopName} 
                        onChange={(e) => setProfile({...profile, shopName: e.target.value})}
                        className="text-center w-full text-sm font-medium text-gray-600 border-b border-gray-300 focus:border-blue-500 outline-none pb-1 bg-transparent placeholder-gray-300"
                        placeholder="Shop Name"
                    />
                     <input 
                        type="text" 
                        value={profile.location} 
                        onChange={(e) => setProfile({...profile, location: e.target.value})}
                        className="text-center w-full text-xs text-gray-500 border-b border-gray-300 focus:border-blue-500 outline-none pb-1 bg-transparent placeholder-gray-300"
                        placeholder="Location"
                    />
                </div>
            ) : (
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight">{profile.shopName}</h2>
                    <p className="text-sm font-semibold text-blue-600 mt-1">👤 {profile.name}</p>
                    <p className="text-xs text-gray-400 mt-1 flex items-center justify-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                        {profile.location}
                    </p>
                </div>
            )}

            <div className="mt-5 flex items-center gap-3">
                <a href={`tel:${profile.phone}`} className="flex items-center gap-1.5 px-4 py-2 bg-green-50 text-green-700 rounded-full text-xs font-bold border border-green-100 hover:bg-green-100 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" /></svg>
                    Call Now
                </a>
                <span className="px-3 py-2 bg-gray-100 text-gray-600 rounded-full text-xs font-bold border border-gray-200">
                    {profile.plan} Plan
                </span>
            </div>
        </div>

        {/* Content Details */}
        <div className="px-5 mt-6 space-y-6">
            
            {/* Bio Section */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
                <div className="flex justify-between items-center mb-3">
                    <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                        📝 Shop Bio / Description
                    </h3>
                    {isEditing && (
                        <button 
                            onClick={generateAiBio}
                            disabled={isGeneratingBio}
                            className="text-[10px] font-bold text-white bg-gradient-to-r from-purple-500 to-indigo-500 px-3 py-1.5 rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-1 disabled:opacity-70"
                        >
                            {isGeneratingBio ? (
                                <span className="animate-pulse">Writing...</span>
                            ) : (
                                <>
                                    <span>✨ AI Write</span>
                                </>
                            )}
                        </button>
                    )}
                </div>
                
                {isEditing ? (
                    <textarea 
                        rows={4}
                        value={profile.bio}
                        onChange={(e) => setProfile({...profile, bio: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm text-gray-700 focus:outline-none focus:border-indigo-500 leading-relaxed"
                        placeholder="Describe your shop..."
                    ></textarea>
                ) : (
                    <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-xl border border-indigo-100/50">
                        <p className="text-sm text-gray-700 leading-relaxed italic">
                            "{profile.bio}"
                        </p>
                    </div>
                )}
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
                <InfoCard 
                    label="Experience" 
                    value={profile.experience} 
                    icon="⭐" 
                    isEditing={isEditing}
                    onChange={(val) => setProfile({...profile, experience: val})}
                />
                <InfoCard 
                    label="Team / Karigar" 
                    value={profile.teamCount} 
                    icon="👨‍🏭" 
                    isEditing={isEditing}
                    onChange={(val) => setProfile({...profile, teamCount: val})}
                />
                <InfoCard 
                    label="Delivery Time" 
                    value={profile.deliveryTime} 
                    icon="⏳" 
                    isEditing={isEditing}
                    onChange={(val) => setProfile({...profile, deliveryTime: val})}
                />
                <InfoCard 
                    label="Shop Timing" 
                    value={profile.timings} 
                    icon="⏰" 
                    isEditing={isEditing}
                    onChange={(val) => setProfile({...profile, timings: val})}
                />
            </div>

            {/* List Sections */}
            <ListSection 
                title="🧵 Services Offered" 
                value={profile.services} 
                isEditing={isEditing}
                onChange={(val) => setProfile({...profile, services: val})}
                placeholder="e.g. Blouse, Suit..."
            />

            <ListSection 
                title="✨ Special Features" 
                value={profile.features} 
                isEditing={isEditing}
                onChange={(val) => setProfile({...profile, features: val})}
                placeholder="e.g. Urgent Delivery..."
            />

            <ListSection 
                title="💳 Payment Methods" 
                value={profile.paymentMethods} 
                isEditing={isEditing}
                onChange={(val) => setProfile({...profile, paymentMethods: val})}
                placeholder="e.g. Cash, UPI..."
            />

            {/* App Settings Menu (Collapsed or Simplified) */}
            <div className="pt-4 border-t border-gray-200">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3 ml-1">App Settings</h3>
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <MenuItem icon="⚙️" label="General Settings" />
                    <div className="h-px bg-gray-50 mx-4"></div>
                    <MenuItem icon="💳" label="Subscription" subLabel="Manage PRO plan & Billing" />
                </div>
            </div>

            <button className="w-full bg-white text-red-500 font-bold py-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center gap-2 hover:bg-red-50 transition-colors">
                Log Out
            </button>
        </div>
    </div>
  );
};

// Sub-components for cleaner code
const InfoCard = ({ label, value, icon, isEditing, onChange }: { label: string, value: string, icon: string, isEditing: boolean, onChange: (val: string) => void }) => (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wide mb-1 flex items-center gap-1">
            <span>{icon}</span> {label}
        </p>
        {isEditing ? (
            <input 
                type="text" 
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg px-2 py-1.5 text-sm font-bold text-gray-900 focus:outline-none focus:border-indigo-500"
            />
        ) : (
            <p className="text-sm font-bold text-gray-900 truncate">{value}</p>
        )}
    </div>
);

const ListSection = ({ title, value, isEditing, onChange, placeholder }: { title: string, value: string, isEditing: boolean, onChange: (val: string) => void, placeholder: string }) => (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-sm font-bold text-gray-900 mb-3">{title}</h3>
        {isEditing ? (
            <input 
                type="text" 
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500"
            />
        ) : (
            <div className="flex flex-wrap gap-2">
                {value.split(',').map((item, idx) => (
                    <span key={idx} className="px-3 py-1.5 bg-gray-50 text-gray-700 text-xs font-semibold rounded-lg border border-gray-200">
                        {item.trim()}
                    </span>
                ))}
            </div>
        )}
    </div>
);

const MenuItem = ({ icon, label, subLabel }: { icon: string, label: string, subLabel?: string }) => (
    <div className="flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer transition-colors active:bg-gray-100">
        <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-lg shadow-sm">
            {icon}
        </div>
        <div className="flex-1">
            <h4 className="text-sm font-bold text-gray-900">{label}</h4>
            {subLabel && <p className="text-xs text-gray-500 mt-0.5">{subLabel}</p>}
        </div>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
    </div>
);
