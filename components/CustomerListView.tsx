
import React, { useState } from 'react';

interface CustomerListViewProps {
  onBack: () => void;
  onAddNew?: () => void;
}

type FilterTab = 'All' | 'Active' | 'Pending' | 'Completed';

interface Customer {
  id: number;
  name: string;
  phone: string;
  avatar: string;
  lastOrder: string;
  status: 'Delivered' | 'Pending' | 'In Progress';
  pendingCount: number;
  lastVisit: string;
}

export const CustomerListView: React.FC<CustomerListViewProps> = ({ onBack, onAddNew }) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const customers: Customer[] = [
    {
      id: 1,
      name: 'Sara Khan',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
      lastOrder: 'Bridal Lehenga',
      status: 'In Progress',
      pendingCount: 1,
      lastVisit: '2 days ago'
    },
    {
      id: 2,
      name: 'Rahul Verma',
      phone: '+91 91234 56789',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
      lastOrder: '3-Piece Suit',
      status: 'Pending',
      pendingCount: 2,
      lastVisit: 'Yesterday'
    },
    {
      id: 3,
      name: 'Priya Singh',
      phone: '+91 88997 76655',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      lastOrder: 'Designer Blouse',
      status: 'Delivered',
      pendingCount: 0,
      lastVisit: '1 week ago'
    },
    {
      id: 4,
      name: 'Amit Patel',
      phone: '+91 77665 54433',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&q=80',
      lastOrder: 'Kurta Pajama',
      status: 'In Progress',
      pendingCount: 1,
      lastVisit: '3 days ago'
    },
    {
      id: 5,
      name: 'Anjali Gupta',
      phone: '+91 66554 43322',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
      lastOrder: 'Anarkali Suit',
      status: 'Delivered',
      pendingCount: 0,
      lastVisit: '2 weeks ago'
    }
  ];

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          customer.phone.includes(searchQuery);
    
    if (!matchesSearch) return false;

    if (activeTab === 'All') return true;
    if (activeTab === 'Active') return customer.status === 'In Progress';
    if (activeTab === 'Pending') return customer.status === 'Pending';
    if (activeTab === 'Completed') return customer.status === 'Delivered';
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'text-blue-600 bg-blue-50 border-blue-100';
      case 'Pending': return 'text-orange-600 bg-orange-50 border-orange-100';
      case 'Delivered': return 'text-green-600 bg-green-50 border-green-100';
      default: return 'text-gray-600 bg-gray-50 border-gray-100';
    }
  };

  return (
    <div className="bg-[#F5F7FB] min-h-screen pb-24 animate-fade-in relative">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-500 to-violet-600 px-4 py-4 pb-8 rounded-b-[2rem] shadow-lg sticky top-0 z-40">
        <div className="flex items-center justify-between text-white mb-4">
          <button onClick={onBack} className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
             </svg>
          </button>
          <h1 className="text-lg font-bold tracking-wide">Customers</h1>
          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
             </svg>
          </button>
        </div>
        
        {/* Search Bar */}
        <div className="relative mb-4">
            <input 
                type="text" 
                placeholder="Search by name or phone..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-white/60 text-sm focus:outline-none focus:bg-white/20 transition-all"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3.5 top-3 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
        </div>

        {/* Tabs */}
        <div className="flex justify-between bg-white/10 p-1 rounded-xl backdrop-blur-sm overflow-x-auto no-scrollbar">
            {['All', 'Active', 'Pending', 'Completed'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab as FilterTab)}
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

      {/* Customer List */}
      <div className="px-5 -mt-4 space-y-4 relative z-30">
          {filteredCustomers.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 flex flex-col items-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-3xl mb-4 text-gray-400">👥</div>
                  <h3 className="font-bold text-gray-900">No Customers Found</h3>
                  <p className="text-sm text-gray-500 mt-1">Try adjusting your search or add a new customer.</p>
              </div>
          ) : (
              filteredCustomers.map((customer) => (
                  <div key={customer.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group relative overflow-hidden">
                      {customer.pendingCount > 0 && (
                          <div className="absolute top-0 right-0 bg-red-500 text-white text-[9px] font-bold px-2 py-0.5 rounded-bl-lg">
                              {customer.pendingCount} Pending Order{customer.pendingCount > 1 ? 's' : ''}
                          </div>
                      )}

                      <div className="flex items-center gap-4 mb-3">
                          <img src={customer.avatar} alt={customer.name} className="w-14 h-14 rounded-full object-cover ring-4 ring-gray-50" />
                          <div className="flex-1 min-w-0">
                              <h3 className="text-base font-bold text-gray-900 truncate">{customer.name}</h3>
                              <p className="text-xs text-gray-500 font-medium mt-0.5">{customer.phone}</p>
                              <div className="flex items-center gap-1 mt-1">
                                  <span className="text-[10px] text-gray-400">Last Visit: {customer.lastVisit}</span>
                              </div>
                          </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded-xl p-3 flex items-center justify-between border border-gray-100">
                          <div>
                              <p className="text-[10px] font-bold text-gray-400 uppercase">Last Order</p>
                              <p className="text-xs font-bold text-gray-900 mt-0.5">{customer.lastOrder}</p>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-1 rounded-md border ${getStatusColor(customer.status)}`}>
                              {customer.status}
                          </span>
                      </div>

                      <div className="flex gap-2 mt-3 pt-3 border-t border-gray-50">
                          <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                              <span className="text-xs font-bold">Call</span>
                          </button>
                          <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-green-50 text-green-600 hover:bg-green-100 transition-colors">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                              <span className="text-xs font-bold">Message</span>
                          </button>
                      </div>
                  </div>
              ))
          )}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={onAddNew}
        className="fixed bottom-6 right-5 w-14 h-14 bg-gradient-to-tr from-indigo-500 to-purple-600 text-white rounded-2xl shadow-xl shadow-indigo-500/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-50 ring-4 ring-[#F5F7FB]"
      >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
      </button>

    </div>
  );
};
