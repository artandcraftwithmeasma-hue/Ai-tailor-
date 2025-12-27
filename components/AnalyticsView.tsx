
import React from 'react';

export const AnalyticsView: React.FC = () => {
  return (
    <div className="bg-[#F5F7FB] min-h-screen pb-24 animate-fade-in">
      {/* Header handled by Main App Shell, but we add a sub-header context if needed or just padding */}
      <div className="p-5 space-y-6">
        
        {/* Section 1: Today's Summary */}
        <div>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Today's Summary</h2>
                <span className="text-xs font-semibold text-gray-400 bg-white px-2 py-1 rounded-lg border border-gray-100">
                    {new Date().toLocaleDateString()}
                </span>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
                <SummaryCard 
                    label="Revenue" 
                    value="₹12,450" 
                    icon="💰" 
                    trend="+12%" 
                    trendUp={true}
                    color="bg-blue-50 text-blue-600"
                />
                <SummaryCard 
                    label="Orders" 
                    value="18" 
                    icon="🛍️" 
                    trend="+5%" 
                    trendUp={true}
                    color="bg-purple-50 text-purple-600"
                />
                <SummaryCard 
                    label="New Customers" 
                    value="6" 
                    icon="👥" 
                    trend="+2" 
                    trendUp={true}
                    color="bg-orange-50 text-orange-600"
                />
                <SummaryCard 
                    label="Delivered" 
                    value="12" 
                    icon="✅" 
                    trend="On Time" 
                    trendUp={true}
                    color="bg-green-50 text-green-600"
                />
            </div>
        </div>

        {/* Section 2: Graphs */}
        <div className="space-y-4">
            {/* Weekly Orders Line Chart */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-sm font-bold text-gray-900">Weekly Orders</h3>
                        <p className="text-xs text-gray-400">Mon - Sun</p>
                    </div>
                    <div className="text-right">
                        <span className="block text-lg font-bold text-gray-900">84</span>
                        <span className="text-xs text-green-500 font-bold">▲ 8% vs last week</span>
                    </div>
                </div>
                
                {/* SVG Line Chart */}
                <div className="h-32 w-full relative">
                    <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                        {/* Gradient Definition */}
                        <defs>
                            <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.2"/>
                                <stop offset="100%" stopColor="#4F46E5" stopOpacity="0"/>
                            </linearGradient>
                        </defs>
                        {/* Area */}
                        <path d="M0,40 L0,30 C10,25 20,35 30,20 C40,5 50,15 60,10 C70,5 80,25 90,15 L100,10 L100,40 Z" fill="url(#lineGradient)" />
                        {/* Line */}
                        <path d="M0,30 C10,25 20,35 30,20 C40,5 50,15 60,10 C70,5 80,25 90,15 L100,10" fill="none" stroke="#4F46E5" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
                        
                        {/* Points */}
                        <circle cx="30" cy="20" r="1.5" fill="white" stroke="#4F46E5" strokeWidth="1" />
                        <circle cx="60" cy="10" r="1.5" fill="white" stroke="#4F46E5" strokeWidth="1" />
                        <circle cx="90" cy="15" r="1.5" fill="white" stroke="#4F46E5" strokeWidth="1" />
                    </svg>
                    
                    {/* X-Axis Labels */}
                    <div className="flex justify-between mt-2 text-[10px] text-gray-400 font-medium">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </div>
            </div>

            {/* Monthly Revenue Bar Chart */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-gray-900">Monthly Revenue</h3>
                    <button className="text-xs text-blue-600 font-bold bg-blue-50 px-2 py-1 rounded">Year 2024</button>
                </div>
                
                <div className="flex items-end justify-between h-32 gap-2">
                    {[40, 65, 45, 80, 55, 90].map((height, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                             <div className="relative w-full rounded-t-md bg-gray-100 group-hover:bg-blue-100 transition-colors flex items-end overflow-hidden" style={{height: '100%'}}>
                                 <div 
                                    className="w-full bg-gradient-to-t from-blue-600 to-indigo-500 rounded-t-md transition-all duration-500"
                                    style={{ height: `${height}%` }}
                                 ></div>
                             </div>
                             <span className="text-[10px] text-gray-400 font-bold">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][idx]}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Section 3: Conversion Insights */}
        <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Ad Performance</h2>
            <div className="bg-gradient-to-br from-indigo-900 to-blue-900 rounded-2xl p-5 text-white shadow-lg shadow-indigo-900/20">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <p className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">Best Performer</p>
                        <h3 className="font-bold text-lg">Wedding Season Reel</h3>
                    </div>
                    <div className="bg-white/20 backdrop-blur-md p-2 rounded-lg">
                        <span className="text-xl">🔥</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
                    <div>
                        <p className="text-indigo-300 text-[10px] font-bold uppercase">Views</p>
                        <p className="text-xl font-bold">24.5k</p>
                    </div>
                    <div>
                        <p className="text-indigo-300 text-[10px] font-bold uppercase">Clicks</p>
                        <p className="text-xl font-bold">1,208</p>
                    </div>
                    <div>
                        <p className="text-indigo-300 text-[10px] font-bold uppercase">Conv. Rate</p>
                        <p className="text-xl font-bold text-green-400">4.9%</p>
                    </div>
                </div>
            </div>
        </div>

        {/* Section 4: Customer Data */}
        <div>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900">Recent Customers</h2>
                <button className="text-xs text-blue-600 font-bold">View All</button>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {[
                    { name: 'Sara Khan', phone: '+91 98765 43210', status: 'Ready', date: 'Today, 10:00 AM', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80' },
                    { name: 'Rahul Verma', phone: '+91 91234 56789', status: 'Stitching', date: 'Yesterday', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80' },
                    { name: 'Priya Singh', phone: '+91 88997 76655', status: 'Delivered', date: '2 days ago', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80' },
                ].map((customer, idx) => (
                    <div key={idx} className="p-4 border-b border-gray-50 last:border-0 flex items-center gap-4 hover:bg-gray-50 transition-colors">
                        <img src={customer.img} alt={customer.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-gray-100" />
                        <div className="flex-1">
                            <h4 className="text-sm font-bold text-gray-900">{customer.name}</h4>
                            <p className="text-xs text-gray-500">{customer.phone}</p>
                        </div>
                        <div className="text-right">
                            <span className={`inline-block px-2 py-1 rounded text-[10px] font-bold mb-1 ${
                                customer.status === 'Ready' ? 'bg-green-100 text-green-700' :
                                customer.status === 'Stitching' ? 'bg-blue-100 text-blue-700' :
                                'bg-gray-100 text-gray-600'
                            }`}>
                                {customer.status}
                            </span>
                            <p className="text-[10px] text-gray-400">{customer.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </div>
    </div>
  );
};

interface SummaryCardProps {
    label: string;
    value: string;
    icon: string;
    trend: string;
    trendUp: boolean;
    color: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ label, value, icon, trend, trendUp, color }) => (
    <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
        <div className="flex justify-between items-start mb-2">
            <div className={`w-8 h-8 rounded-lg ${color} flex items-center justify-center text-sm`}>
                {icon}
            </div>
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${trendUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {trend}
            </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-0.5">{value}</h3>
        <p className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">{label}</p>
    </div>
);
