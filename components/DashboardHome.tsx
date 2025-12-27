
import React from 'react';

interface DashboardHomeProps {
    onNavigate: (tab: 'home' | 'analytics' | 'create' | 'messages' | 'profile' | 'tailoring-order' | 'auto-measurement' | 'social-creator' | 'app-icon-generator' | 'karigar-profile' | 'fabric-visualizer' | 'active-orders' | 'pending-orders' | 'revenue' | 'customers' | 'offers-promotion') => void;
}

export const DashboardHome: React.FC<DashboardHomeProps> = ({ onNavigate }) => {
    
    const stats = [
        { label: 'Active Orders', value: '24', icon: '🛍️', color: 'bg-blue-50 text-blue-600', action: () => onNavigate('active-orders') },
        { label: 'Pending', value: '08', icon: '⏳', color: 'bg-orange-50 text-orange-600', action: () => onNavigate('pending-orders') },
        { label: 'Revenue', value: '₹42k', icon: '💰', color: 'bg-green-50 text-green-600', action: () => onNavigate('revenue') },
        { label: 'Customers', value: '1.2k', icon: '👥', color: 'bg-purple-50 text-purple-600', action: () => onNavigate('customers') },
    ];

    const socialPlatforms = [
        { name: 'Instagram', gradient: 'from-yellow-400 via-red-500 to-purple-500', icon: '📸' },
        { name: 'Facebook', gradient: 'from-blue-600 to-blue-700', icon: 'fb' },
        { name: 'YouTube', gradient: 'from-red-500 to-red-600', icon: '▶️' },
        { name: 'Business', gradient: 'from-blue-400 to-green-500', icon: 'G' },
        { name: 'WhatsApp', gradient: 'from-green-400 to-green-600', icon: '💬' },
        { name: 'Share All', gradient: 'from-gray-700 to-gray-900', icon: '🔗' },
    ];

    const reviews = [
        { id: 1, name: 'Sara Khan', dress: 'Bridal Lehenga', rating: 5, img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', comment: 'Absolutely loved the fitting! The embroidery detail is exactly what I wanted.' },
        { id: 2, name: 'Priya Sharma', dress: 'Designer Blouse', rating: 4.8, img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', comment: 'Quick delivery and very professional stitching.' },
    ];

    return (
        <div className="p-5 pb-24 space-y-8 animate-fade-in">
            
            {/* Welcome Card */}
            <div className="bg-gradient-to-br from-indigo-500 to-violet-500 rounded-3xl p-6 text-white shadow-xl shadow-indigo-500/30 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl -ml-10 -mb-10 pointer-events-none"></div>
                
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <p className="text-blue-200 text-sm font-medium mb-1">Good Morning,</p>
                            <h2 className="text-3xl font-bold tracking-tight">Asma 👋</h2>
                        </div>
                        <div className="bg-white/20 backdrop-blur-md p-2 rounded-xl border border-white/10">
                           <span className="text-xs font-bold px-1">PRO</span>
                        </div>
                    </div>
                    
                    <p className="text-blue-100 text-sm font-medium mb-4 max-w-[80%] leading-relaxed opacity-90">
                        Manage your tailoring business with smart AI tools & analytics.
                    </p>
                    
                    <button onClick={() => onNavigate('tailoring-order')} className="bg-gradient-to-r from-indigo-500 to-violet-500 text-white px-5 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center gap-2 border border-white/20">
                        <span>+ New Tailoring Order</span>
                    </button>
                </div>
            </div>

            {/* Key Stats Grid */}
            <div>
                <div className="flex items-center justify-between mb-4 px-1">
                    <h3 className="text-lg font-bold text-gray-900">Overview</h3>
                    <span className="text-xs font-semibold text-gray-400">Last 30 Days</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat, idx) => (
                        <div 
                            key={idx} 
                            onClick={stat.action}
                            className={`bg-white p-4 rounded-2xl shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100 flex flex-col items-start gap-3 hover:shadow-md transition-shadow ${stat.action ? 'cursor-pointer hover:bg-gray-50' : ''}`}
                        >
                            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center text-xl`}>
                                {stat.icon}
                            </div>
                            <div>
                                <span className="text-2xl font-bold text-gray-900 block">{stat.value}</span>
                                <span className="text-xs font-medium text-gray-400">{stat.label}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Smart Tools Section */}
            <div>
                 <h3 className="text-lg font-bold text-gray-900 mb-4 px-1">Smart Tools</h3>
                 <div className="space-y-4">
                    {/* Auto Measurement Button */}
                    <button 
                        onClick={() => onNavigate('auto-measurement')}
                        className="w-full bg-white rounded-2xl p-1 shadow-sm border border-gray-100 group transition-all active:scale-[0.99] hover:border-blue-200"
                    >
                        <div className="flex items-center p-4">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <div className="ml-4 text-left flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-bold text-gray-900">Auto Measurement</h4>
                                    <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">AI</span>
                                </div>
                                <p className="text-xs text-gray-500 leading-tight">Get accurate body sizes from a single photo.</p>
                            </div>
                             <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                            </div>
                        </div>
                    </button>

                    {/* Fabric Visualizer Button */}
                    <button 
                        onClick={() => onNavigate('fabric-visualizer')}
                        className="w-full bg-white rounded-2xl p-1 shadow-sm border border-gray-100 group transition-all active:scale-[0.99] hover:border-teal-200"
                    >
                        <div className="flex items-center p-4">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-400 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 group-hover:scale-105 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div className="ml-4 text-left flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-bold text-gray-900">Fabric Visualizer</h4>
                                    <span className="bg-gradient-to-r from-teal-500 to-green-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-sm">NEW</span>
                                </div>
                                <p className="text-xs text-gray-500 leading-tight">Visualize any fabric pattern on a dress.</p>
                            </div>
                             <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-teal-50 group-hover:text-teal-500 transition-colors">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                            </div>
                        </div>
                    </button>

                    {/* Post Creator Button */}
                    <button 
                        onClick={() => onNavigate('social-creator')}
                        className="w-full bg-white rounded-2xl p-1 shadow-sm border border-gray-100 group transition-all active:scale-[0.99] hover:border-pink-200"
                    >
                        <div className="flex items-center p-4">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-500 flex items-center justify-center text-white shadow-lg shadow-pink-500/20 group-hover:scale-105 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                                </svg>
                            </div>
                            <div className="ml-4 text-left flex-1">
                                <h4 className="font-bold text-gray-900 mb-1">Tailor Post Creator</h4>
                                <p className="text-xs text-gray-500 leading-tight">Generate Reels, Posts & Offers instantly.</p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-pink-50 group-hover:text-pink-500 transition-colors">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                            </div>
                        </div>
                    </button>
                    
                    <div className="grid grid-cols-3 gap-2">
                        {/* App Icon Generator Button */}
                         <button 
                            onClick={() => onNavigate('app-icon-generator')}
                            className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 group transition-all active:scale-[0.99] hover:border-purple-200 flex flex-col items-center text-center gap-2"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-[10px] text-gray-900 leading-tight">Brand Studio</h4>
                            </div>
                        </button>
                        
                         {/* Karigar Profile Button */}
                         <button 
                            onClick={() => onNavigate('karigar-profile')}
                            className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 group transition-all active:scale-[0.99] hover:border-orange-200 flex flex-col items-center text-center gap-2"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-400 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-[10px] text-gray-900 leading-tight">Manage Staff</h4>
                            </div>
                        </button>

                         {/* Offers & Promotion Button (NEW) */}
                         <button 
                            onClick={() => onNavigate('offers-promotion')}
                            className="bg-white rounded-xl p-3 shadow-sm border border-gray-100 group transition-all active:scale-[0.99] hover:border-red-200 flex flex-col items-center text-center gap-2"
                        >
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-500 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-red-500/20 group-hover:scale-105 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-[10px] text-gray-900 leading-tight">Send Offers</h4>
                            </div>
                        </button>
                    </div>

                 </div>
            </div>

            {/* Social Media Action Bar */}
            <div>
                 <h3 className="text-lg font-bold text-gray-900 mb-4 px-1">Share & Grow</h3>
                 <div className="overflow-x-auto no-scrollbar pb-2 -mx-5 px-5">
                     <div className="flex gap-4 w-max">
                         {socialPlatforms.map((platform) => (
                             <button key={platform.name} onClick={() => onNavigate('social-creator')} className="flex flex-col items-center gap-2 group">
                                 <div className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${platform.gradient} text-white flex items-center justify-center text-2xl shadow-lg shadow-gray-200 transform group-hover:scale-105 transition-transform`}>
                                     {platform.icon === 'fb' ? (
                                         <span className="font-bold text-xl">f</span>
                                     ) : (
                                         <span>{platform.icon}</span>
                                     )}
                                 </div>
                                 <span className="text-[10px] font-medium text-gray-600">{platform.name}</span>
                             </button>
                         ))}
                     </div>
                 </div>
            </div>

            {/* Customer Highlights */}
            <div>
                 <div className="flex items-center justify-between mb-4 px-1">
                    <h3 className="text-lg font-bold text-gray-900">✨ Customer Highlights</h3>
                    <button className="text-xs text-blue-600 font-semibold">View All</button>
                </div>
                <div className="flex gap-4 overflow-x-auto no-scrollbar -mx-5 px-5 pb-4">
                    {reviews.map((review) => (
                        <div key={review.id} className="min-w-[280px] bg-white rounded-2xl p-4 shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-gray-100">
                            <div className="flex items-center gap-3 mb-3">
                                <img src={review.img} alt={review.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm" />
                                <div>
                                    <h4 className="text-sm font-bold text-gray-900">{review.name}</h4>
                                    <p className="text-[10px] text-gray-500">{review.dress}</p>
                                </div>
                                <div className="ml-auto bg-green-50 text-green-700 text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1">
                                    ★ {review.rating}
                                </div>
                            </div>
                            <p className="text-xs text-gray-600 italic mb-4 leading-relaxed">"{review.comment}"</p>
                            <div className="flex gap-2 border-t border-gray-50 pt-3">
                                <button className="flex-1 text-[10px] font-bold text-gray-600 bg-gray-50 py-2 rounded-lg hover:bg-gray-100">Before/After</button>
                                <button className="flex-1 text-[10px] font-bold text-white bg-blue-600 py-2 rounded-lg shadow-sm hover:bg-blue-700">Share Review</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};
