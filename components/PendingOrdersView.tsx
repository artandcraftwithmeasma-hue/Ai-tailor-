
import React, { useState } from 'react';

interface PendingOrdersViewProps {
  onBack: () => void;
  onNavigateToNewOrder: () => void;
}

type FilterTab = 'All Pending' | 'Today' | 'This Week';

interface PendingOrder {
  id: string;
  customerName: string;
  customerImg: string;
  itemType: string;
  dueDate: string;
  priority: 'High' | 'Medium' | 'Low';
  daysLeft: number; // For sorting/visual urgency
  amount: string;
}

export const PendingOrdersView: React.FC<PendingOrdersViewProps> = ({ onBack, onNavigateToNewOrder }) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('All Pending');

  const orders: PendingOrder[] = [
    {
      id: '#ORD-892',
      customerName: 'Meera Reddy',
      customerImg: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      itemType: 'Silk Saree Blouse',
      dueDate: 'Today, 6:00 PM',
      priority: 'High',
      daysLeft: 0,
      amount: '₹850'
    },
    {
      id: '#ORD-889',
      customerName: 'Karan Malhotra',
      customerImg: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
      itemType: 'Formal Shirt Alteration',
      dueDate: 'Tomorrow',
      priority: 'Medium',
      daysLeft: 1,
      amount: '₹300'
    },
    {
      id: '#ORD-884',
      customerName: 'Sanya Mir',
      customerImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80',
      itemType: 'Anarkali Suit',
      dueDate: 'Oct 25, 2025',
      priority: 'High',
      daysLeft: 2,
      amount: '₹4,200'
    },
    {
      id: '#ORD-878',
      customerName: 'Vikram Singh',
      customerImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
      itemType: 'Sherwani Stitching',
      dueDate: 'Oct 28, 2025',
      priority: 'Low',
      daysLeft: 5,
      amount: '₹15,000'
    }
  ];

  const filteredOrders = orders.filter(order => {
    if (activeTab === 'All Pending') return true;
    if (activeTab === 'Today') return order.daysLeft === 0;
    if (activeTab === 'This Week') return order.daysLeft <= 7;
    return true;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-600 border-red-200';
      case 'Medium': return 'bg-orange-100 text-orange-600 border-orange-200';
      case 'Low': return 'bg-green-100 text-green-600 border-green-200';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getItemIcon = (type: string) => {
    if (type.includes('Blouse') || type.includes('Saree')) return '👚';
    if (type.includes('Suit') || type.includes('Sherwani')) return '👔';
    if (type.includes('Shirt')) return '👕';
    return '🧵';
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
          <h1 className="text-lg font-bold tracking-wide">Pending Orders</h1>
          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
             </svg>
          </button>
        </div>
        
        {/* Tabs */}
        <div className="flex justify-between bg-white/10 p-1 rounded-xl backdrop-blur-sm overflow-x-auto no-scrollbar">
            {['All Pending', 'Today', 'This Week'].map((tab) => (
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

      {/* Orders List */}
      <div className="px-5 -mt-4 space-y-4 relative z-30">
          {filteredOrders.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center shadow-sm border border-gray-100 flex flex-col items-center">
                  <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-3xl mb-4 text-green-500">✓</div>
                  <h3 className="font-bold text-gray-900">All Caught Up!</h3>
                  <p className="text-sm text-gray-500 mt-1">No pending orders for this selection.</p>
              </div>
          ) : (
              filteredOrders.map((order) => (
                  <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group relative overflow-hidden">
                      {/* Priority Stripe */}
                      {order.priority === 'High' && (
                          <div className="absolute top-0 left-0 w-1 h-full bg-red-500"></div>
                      )}
                      
                      <div className="flex justify-between items-start mb-3 pl-2">
                          <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-md">{order.id}</span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getPriorityColor(order.priority)}`}>
                              {order.priority} Priority
                          </span>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-4 pl-2">
                          <img src={order.customerImg} alt={order.customerName} className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-50" />
                          <div>
                              <h3 className="text-sm font-bold text-gray-900">{order.customerName}</h3>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                  <span className="text-sm">{getItemIcon(order.itemType)}</span>
                                  <p className="text-xs text-gray-500 font-medium">{order.itemType}</p>
                              </div>
                          </div>
                          <div className="ml-auto text-right">
                               <p className="text-sm font-bold text-gray-900">{order.amount}</p>
                               <span className="text-[10px] font-semibold text-orange-500 bg-orange-50 px-1.5 py-0.5 rounded">Pending</span>
                          </div>
                      </div>
                      
                      <div className="pt-3 border-t border-gray-50 flex items-center justify-between pl-2">
                          <div className="flex items-center gap-1.5 text-gray-500">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                              <span className="text-xs font-medium">Due: <span className={`${order.priority === 'High' ? 'text-red-600 font-bold' : 'text-gray-900 font-semibold'}`}>{order.dueDate}</span></span>
                          </div>
                          <button className="text-xs font-bold text-white bg-gray-900 px-3 py-1.5 rounded-lg shadow-sm hover:bg-black transition-colors">
                              View
                          </button>
                      </div>
                  </div>
              ))
          )}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={onNavigateToNewOrder}
        className="fixed bottom-6 right-5 w-14 h-14 bg-gradient-to-tr from-indigo-500 to-purple-600 text-white rounded-2xl shadow-xl shadow-indigo-500/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-50 ring-4 ring-[#F5F7FB]"
      >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
      </button>

    </div>
  );
};
