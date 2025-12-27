
import React, { useState } from 'react';

interface RevenueViewProps {
  onBack: () => void;
}

type TimeFilter = 'Today' | 'This Week' | 'This Month';

export const RevenueView: React.FC<RevenueViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<TimeFilter>('This Month');

  // Mock data that changes based on filter would typically go here
  const stats = {
      revenue: '₹42,500',
      orders: '24',
      delivered: '18',
      customers: '12'
  };

  return (
    <div className="bg-[#F5F7FB] min-h-screen pb-24 animate-fade-in relative">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-blue-600 px-4 py-4 pb-8 rounded-b-[2rem] shadow-lg sticky top-0 z-40">
        <div className="flex items-center justify-between text-white mb-4">
          <button onClick={onBack} className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
             </svg>
          </button>
          <h1 className="text-lg font-bold tracking-wide">Revenue</h1>
          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
             </svg>
          </button>
        </div>
        
        {/* Tabs */}
        <div className="flex justify-between bg-white/10 p-1 rounded-xl backdrop-blur-sm overflow-x-auto no-scrollbar">
            {['Today', 'This Week', 'This Month'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab as TimeFilter)}
                    className={`flex-1 min-w-fit px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                        activeTab === tab 
                        ? 'bg-white text-indigo-600 shadow-md' 
                        : 'text-white/80 hover:bg-white/10'
                    }`}
                >
                    {tab}
                </button>
            ))}
        </div>
      </div>

      <div className="px-5 -mt-6 relative z-30 space-y-6">
          
          {/* Summary Cards Grid */}
          <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-32">
                  <div className="flex justify-between items-start">
                      <div className="w-8 h-8 rounded-full bg-green-50 text-green-600 flex items-center justify-center text-lg">💰</div>
                      <span className="text-[10px] font-bold text-green-600 bg-green-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          ▲ 12%
                      </span>
                  </div>
                  <div>
                      <h3 className="text-2xl font-bold text-gray-900">{stats.revenue}</h3>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">Total Revenue</p>
                  </div>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-32">
                  <div className="flex justify-between items-start">
                      <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-lg">🛍️</div>
                      <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          ▲ 5%
                      </span>
                  </div>
                  <div>
                      <h3 className="text-2xl font-bold text-gray-900">{stats.orders}</h3>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">Orders Received</p>
                  </div>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-28">
                  <div className="flex justify-between items-start">
                      <div className="w-8 h-8 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center text-lg">🚚</div>
                      <span className="text-[10px] font-bold text-gray-400">Total</span>
                  </div>
                  <div>
                      <h3 className="text-xl font-bold text-gray-900">{stats.delivered}</h3>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">Delivered</p>
                  </div>
              </div>

              <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-28">
                  <div className="flex justify-between items-start">
                      <div className="w-8 h-8 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center text-lg">👥</div>
                      <span className="text-[10px] font-bold text-green-600">▲ 2</span>
                  </div>
                  <div>
                      <h3 className="text-xl font-bold text-gray-900">{stats.customers}</h3>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">New Customers</p>
                  </div>
              </div>
          </div>

          {/* Charts Section */}
          <div className="space-y-4">
              
              {/* Weekly Revenue Chart */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h3 className="text-sm font-bold text-gray-900">Weekly Revenue</h3>
                        <p className="text-xs text-gray-400">Current Week Performance</p>
                    </div>
                    <div className="text-right">
                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">Avg: ₹6k/day</span>
                    </div>
                </div>
                
                <div className="h-32 w-full relative">
                    <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#4F46E5" stopOpacity="0.2"/>
                                <stop offset="100%" stopColor="#4F46E5" stopOpacity="0"/>
                            </linearGradient>
                        </defs>
                        <path d="M0,35 C10,30 20,38 30,25 C40,15 50,20 60,10 C70,5 80,15 90,10 L100,5 L100,40 L0,40 Z" fill="url(#revenueGradient)" />
                        <path d="M0,35 C10,30 20,38 30,25 C40,15 50,20 60,10 C70,5 80,15 90,10 L100,5" fill="none" stroke="#4F46E5" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
                        
                        <circle cx="30" cy="25" r="2" fill="white" stroke="#4F46E5" strokeWidth="1.5" />
                        <circle cx="60" cy="10" r="2" fill="white" stroke="#4F46E5" strokeWidth="1.5" />
                        <circle cx="90" cy="10" r="2" fill="white" stroke="#4F46E5" strokeWidth="1.5" />
                    </svg>
                    <div className="flex justify-between mt-2 text-[10px] text-gray-400 font-medium">
                        <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
                    </div>
                </div>
              </div>

              {/* Monthly Bar Chart */}
              <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-bold text-gray-900">Monthly Growth</h3>
                    <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        <span className="text-[10px] text-gray-400">Revenue</span>
                    </div>
                </div>
                
                <div className="flex items-end justify-between h-32 gap-3 px-2">
                    {[35, 55, 45, 70, 60, 85].map((height, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                             <div className="relative w-full rounded-md bg-gray-50 flex items-end overflow-hidden" style={{height: '100%'}}>
                                 <div 
                                    className="w-full bg-gradient-to-t from-blue-500 to-indigo-400 rounded-md transition-all duration-500 group-hover:from-indigo-600 group-hover:to-purple-500"
                                    style={{ height: `${height}%` }}
                                 >
                                     <div className="opacity-0 group-hover:opacity-100 absolute -top-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded transition-opacity">
                                         {height}k
                                     </div>
                                 </div>
                             </div>
                             <span className="text-[10px] text-gray-400 font-bold">{['May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'][idx]}</span>
                        </div>
                    ))}
                </div>
              </div>

          </div>

          {/* Bottom Section: Insights */}
          <div className="grid grid-cols-1 gap-4">
              <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-5 text-white shadow-lg">
                  <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-2xl backdrop-blur-sm">
                          👗
                      </div>
                      <div className="flex-1">
                          <p className="text-xs text-gray-400 font-bold uppercase tracking-wide">Best Selling Item</p>
                          <h3 className="text-lg font-bold">Bridal Lehenga</h3>
                          <p className="text-xs text-green-400 font-medium mt-1">12 Orders this month</p>
                      </div>
                      <div className="text-right">
                          <p className="text-xl font-bold">₹1.8L</p>
                          <p className="text-[10px] text-gray-400">Revenue</p>
                      </div>
                  </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
                  <h3 className="text-sm font-bold text-gray-900 mb-3">Customer Insight</h3>
                  <div className="flex items-center justify-between">
                       <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center border border-orange-100">
                               <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                               </svg>
                           </div>
                           <div>
                               <p className="text-xs font-bold text-gray-500">Retention Rate</p>
                               <p className="text-sm font-bold text-gray-900">85% Returning</p>
                           </div>
                       </div>
                       <button className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors">
                           View Details
                       </button>
                  </div>
              </div>
          </div>
      </div>
    </div>
  );
};
