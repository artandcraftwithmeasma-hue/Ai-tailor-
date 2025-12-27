
import React, { useState, useRef } from 'react';

interface KarigarProfileViewProps {
  onBack: () => void;
}

export const KarigarProfileView: React.FC<KarigarProfileViewProps> = ({ onBack }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    whatsapp: '+91 98765 43210',
    address: 'Shop No. 4, Textile Market, Lucknow, India',
    experience: '8 Years',
    capacity: '5-7 Items',
    workingHours: '10:00 AM - 8:00 PM',
    specialties: ['Blouse Design', 'Suits', 'Lehenga', 'Zardosi Work', 'Alteration'],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
    idProof: 'Aadhaar Card.pdf',
    certificate: 'Master Tailor Cert.jpg'
  });

  const [newSpecialty, setNewSpecialty] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const idProofInputRef = useRef<HTMLInputElement>(null);
  const certInputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, you would save to backend here
  };

  const removeSpecialty = (tag: string) => {
    setProfile(prev => ({ ...prev, specialties: prev.specialties.filter(s => s !== tag) }));
  };

  const addSpecialty = () => {
    if (newSpecialty.trim()) {
      setProfile(prev => ({ ...prev, specialties: [...prev.specialties, newSpecialty.trim()] }));
      setNewSpecialty('');
    }
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = (ev) => setProfile(prev => ({ ...prev, avatar: ev.target?.result as string }));
        reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleDocUpload = (type: 'id' | 'cert', e: React.ChangeEvent<HTMLInputElement>) => {
       if (e.target.files && e.target.files[0]) {
           const fileName = e.target.files[0].name;
           if (type === 'id') setProfile(prev => ({ ...prev, idProof: fileName }));
           else setProfile(prev => ({ ...prev, certificate: fileName }));
       }
  };

  // --- VIEW MODE UI ---
  if (!isEditing) {
      return (
        <div className="bg-[#F5F7FB] min-h-screen pb-24 animate-fade-in relative">
        {/* Header Section */}
        <div className="bg-gradient-to-br from-indigo-500 to-violet-600 p-6 pb-16 rounded-b-[2.5rem] shadow-xl relative z-10 transition-all duration-300">
            {/* Nav Bar */}
            <div className="flex items-center justify-between text-white mb-6">
            <button onClick={onBack} className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md border border-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <h1 className="text-lg font-bold tracking-wide">Karigar Profile</h1>
            <button 
                onClick={() => setIsEditing(true)}
                className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md border border-white/10 text-white"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
            </button>
            </div>

            {/* Profile Card */}
            <div className="flex flex-col items-center">
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full blur opacity-50 group-hover:opacity-75 transition duration-200"></div>
                    <img 
                        src={profile.avatar} 
                        alt="Karigar" 
                        className="relative w-28 h-28 rounded-full border-4 border-white shadow-lg object-cover" 
                    />
                    <div className="absolute bottom-1 right-1 bg-green-500 border-4 border-white w-6 h-6 rounded-full shadow-sm" title="Online"></div>
                </div>
                
                <h2 className="text-2xl font-bold text-white mt-4 tracking-tight">{profile.name}</h2>
                
                <div className="flex flex-wrap justify-center gap-2 mt-3">
                    {profile.specialties.slice(0, 3).map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-semibold text-white border border-white/20 shadow-sm">
                            {tag}
                        </span>
                    ))}
                </div>
                
                <div className="flex items-center gap-1.5 mt-3 bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm">
                    <span className="text-yellow-400 text-sm">★</span>
                    <span className="text-white font-bold text-sm">4.8</span>
                    <span className="text-indigo-100 text-xs opacity-80 pl-1">(124 Reviews)</span>
                </div>
            </div>
        </div>

        {/* Content Container */}
        <div className="px-5 -mt-8 space-y-5 relative z-20">
            
            {/* 1. Contact Information */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Contact Information</h3>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 w-full">
                            <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-bold text-gray-900">{profile.phone}</p>
                                <p className="text-xs text-gray-500">Primary Mobile</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <button className="w-9 h-9 rounded-full bg-green-50 text-green-600 flex items-center justify-center border border-green-100 hover:bg-green-100 transition-colors">
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                            </button>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-50 text-gray-500 flex items-center justify-center flex-shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-bold text-gray-900">{profile.address}</p>
                            <p className="text-xs text-gray-500">Work Address</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* 2. Work Details */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Work Details</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <p className="text-xs text-gray-500 mb-1">Experience</p>
                        <p className="text-lg font-bold text-gray-900">{profile.experience}</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                        <p className="text-xs text-gray-500 mb-1">Daily Capacity</p>
                        <p className="text-lg font-bold text-gray-900">{profile.capacity}</p>
                    </div>
                </div>

                <div>
                    <p className="text-xs text-gray-500 mb-2">Specialties</p>
                    <div className="flex flex-wrap gap-2">
                        {profile.specialties.map(spec => (
                            <span key={spec} className="px-2.5 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-lg border border-purple-100">
                                {spec}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

             {/* 3. Performance Stats */}
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                 <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Performance</h3>
                 <div className="flex justify-between items-center text-center">
                     <div>
                         <p className="text-xl font-bold text-gray-900">1,240</p>
                         <p className="text-[10px] text-gray-500 font-bold uppercase">Orders</p>
                     </div>
                     <div className="w-px h-8 bg-gray-100"></div>
                     <div>
                         <p className="text-xl font-bold text-green-600">98%</p>
                         <p className="text-[10px] text-gray-500 font-bold uppercase">On Time</p>
                     </div>
                     <div className="w-px h-8 bg-gray-100"></div>
                     <div>
                         <p className="text-xl font-bold text-blue-600">4.8</p>
                         <p className="text-[10px] text-gray-500 font-bold uppercase">Rating</p>
                     </div>
                 </div>
            </div>
            
             {/* 4. Documents */}
             <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Documents</h3>
                <div className="space-y-3">
                     <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                         <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" /></svg>
                         </div>
                         <div className="flex-1">
                             <p className="text-sm font-bold text-gray-900">ID Proof</p>
                             <p className="text-xs text-green-600 font-medium">Verified</p>
                         </div>
                         <button className="text-xs font-bold text-gray-500 hover:text-gray-700">View</button>
                     </div>
                     <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                         <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                         </div>
                         <div className="flex-1">
                             <p className="text-sm font-bold text-gray-900">Skill Certificate</p>
                             <p className="text-xs text-green-600 font-medium">Verified</p>
                         </div>
                         <button className="text-xs font-bold text-gray-500 hover:text-gray-700">View</button>
                     </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
                <button className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transition-all active:scale-[0.98]">
                    Assign Work
                </button>
                <button className="flex-1 bg-white border border-gray-200 text-gray-700 font-bold py-3.5 rounded-xl hover:bg-gray-50 transition-colors shadow-sm">
                    Message Karigar
                </button>
            </div>

        </div>
        </div>
      );
  }

  // --- EDIT MODE UI ---
  return (
    <div className="bg-[#F5F7FB] min-h-screen pb-24 animate-fade-in relative">
        {/* Edit Header */}
        <div className="bg-gradient-to-br from-indigo-500 to-violet-600 px-4 py-4 pb-8 rounded-b-[2rem] shadow-lg sticky top-0 z-40">
            <div className="flex items-center justify-between text-white">
                <button onClick={() => setIsEditing(false)} className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md border border-white/10">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <h1 className="text-lg font-bold tracking-wide">Edit Karigar Profile</h1>
                <button onClick={handleSave} className="p-2 bg-green-500 rounded-full hover:bg-green-600 transition-colors shadow-lg border border-white/20 text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </button>
            </div>
        </div>

        <div className="px-5 -mt-6 relative z-30 space-y-6">
            
            {/* Profile Picture Upload */}
            <div className="flex flex-col items-center">
                 <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                    <img 
                        src={profile.avatar} 
                        alt="Karigar" 
                        className="w-28 h-28 rounded-full border-4 border-white shadow-md object-cover" 
                    />
                    <div className="absolute inset-0 rounded-full bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    </div>
                    <div className="absolute bottom-1 right-1 bg-blue-600 border-2 border-white w-8 h-8 rounded-full shadow-sm flex items-center justify-center">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                    </div>
                 </div>
                 <input type="file" ref={fileInputRef} onChange={handleAvatarChange} className="hidden" accept="image/*" />
            </div>

            {/* Form Fields */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                
                {/* Name */}
                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Karigar Name</label>
                    <input 
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile({...profile, name: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm font-bold text-gray-900 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
                    />
                </div>

                {/* Contact Info */}
                <div className="grid grid-cols-1 gap-4">
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Phone Number</label>
                        <input 
                            type="tel"
                            value={profile.phone}
                            onChange={(e) => setProfile({...profile, phone: e.target.value})}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm font-semibold text-gray-900 focus:outline-none focus:border-indigo-500"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">WhatsApp Number <span className="text-gray-300 normal-case">(Optional)</span></label>
                        <input 
                            type="tel"
                            value={profile.whatsapp}
                            onChange={(e) => setProfile({...profile, whatsapp: e.target.value})}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm font-semibold text-gray-900 focus:outline-none focus:border-indigo-500"
                        />
                    </div>
                </div>

                {/* Address */}
                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Address</label>
                    <textarea 
                        value={profile.address}
                        onChange={(e) => setProfile({...profile, address: e.target.value})}
                        rows={2}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm font-medium text-gray-900 focus:outline-none focus:border-indigo-500 resize-none"
                    ></textarea>
                </div>
            </div>

            {/* Work Details */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Work Details</h3>
                
                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Experience</label>
                        <input 
                            type="text"
                            value={profile.experience}
                            onChange={(e) => setProfile({...profile, experience: e.target.value})}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm font-bold text-gray-900 focus:outline-none focus:border-indigo-500"
                        />
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Daily Capacity</label>
                        <input 
                            type="text"
                            value={profile.capacity}
                            onChange={(e) => setProfile({...profile, capacity: e.target.value})}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm font-bold text-gray-900 focus:outline-none focus:border-indigo-500"
                        />
                    </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Working Hours</label>
                    <input 
                        type="text"
                        value={profile.workingHours}
                        onChange={(e) => setProfile({...profile, workingHours: e.target.value})}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 px-4 text-sm font-bold text-gray-900 focus:outline-none focus:border-indigo-500"
                    />
                </div>

                <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Specialties</label>
                    <div className="flex flex-wrap gap-2 mb-2">
                        {profile.specialties.map(spec => (
                            <span key={spec} className="px-3 py-1 bg-purple-50 text-purple-700 text-xs font-bold rounded-lg border border-purple-100 flex items-center gap-2">
                                {spec}
                                <button onClick={() => removeSpecialty(spec)} className="text-purple-400 hover:text-purple-600 font-bold">×</button>
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input 
                            type="text"
                            value={newSpecialty}
                            onChange={(e) => setNewSpecialty(e.target.value)}
                            className="flex-1 bg-gray-50 border border-gray-200 rounded-xl py-2 px-4 text-sm font-medium focus:outline-none focus:border-indigo-500"
                            placeholder="Add new skill..."
                            onKeyDown={(e) => e.key === 'Enter' && addSpecialty()}
                        />
                        <button onClick={addSpecialty} className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold">Add</button>
                    </div>
                </div>
            </div>

            {/* Documents Section */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-4">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Documents</h3>
                
                <div className="space-y-3">
                     {/* ID Proof */}
                     <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                         <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" /></svg>
                             </div>
                             <div>
                                 <p className="text-sm font-bold text-gray-900">ID Proof</p>
                                 <p className="text-xs text-gray-500 truncate max-w-[150px]">{profile.idProof || 'Not Uploaded'}</p>
                             </div>
                         </div>
                         <button onClick={() => idProofInputRef.current?.click()} className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-blue-600 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                         </button>
                         <input type="file" ref={idProofInputRef} onChange={(e) => handleDocUpload('id', e)} className="hidden" />
                     </div>

                     {/* Certificate */}
                     <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100">
                         <div className="flex items-center gap-3">
                             <div className="w-10 h-10 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                             </div>
                             <div>
                                 <p className="text-sm font-bold text-gray-900">Skill Certificate</p>
                                 <p className="text-xs text-gray-500 truncate max-w-[150px]">{profile.certificate || 'Not Uploaded'}</p>
                             </div>
                         </div>
                         <button onClick={() => certInputRef.current?.click()} className="p-2 bg-white border border-gray-200 rounded-lg text-gray-500 hover:text-orange-600 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                         </button>
                         <input type="file" ref={certInputRef} onChange={(e) => handleDocUpload('cert', e)} className="hidden" />
                     </div>
                </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex gap-3 pt-4 pb-4">
                 <button 
                    onClick={() => setIsEditing(false)}
                    className="flex-1 py-3.5 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-colors"
                 >
                    Cancel
                 </button>
                 <button 
                    onClick={handleSave}
                    className="flex-[2] py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transition-all active:scale-[0.98]"
                 >
                     Save Changes
                 </button>
            </div>

        </div>
    </div>
  );
};
