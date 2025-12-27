
import React, { useState } from 'react';

interface ActiveOrdersViewProps {
  onBack: () => void;
  onNavigateToNewOrder: () => void;
}

type OrderStatus = 'All' | 'In Progress' | 'Pending Delivery' | 'Completed';

interface Order {
  id: string;
  customerName: string;
  customerImg: string;
  itemType: string;
  status: string; // "In Progress", "Cutting", "Stitching", "Ready", "Delivered"
  deliveryDate: string;
  price: string;
}

export const ActiveOrdersView: React.FC<ActiveOrdersViewProps> = ({ onBack, onNavigateToNewOrder }) => {
  const [activeTab, setActiveTab] = useState<OrderStatus>('All');

  const orders: Order[] = [
    {
      id: '#ORD-890',
      customerName: 'Sara Khan',
      customerImg: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
      itemType: 'Bridal Lehenga',
      status: 'In Progress',
      deliveryDate: 'Oct 24, 2025',
      price: '₹12,500'
    },
    {
      id: '#ORD-885',
      customerName: 'Rahul Verma',
      customerImg: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
      itemType: '3-Piece Suit',
      status: 'Cutting',
      deliveryDate: 'Oct 26, 2025',
      price: '₹8,000'
    },
    {
      id: '#ORD-882',
      customerName: 'Priya Singh',
      customerImg: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      itemType: 'Designer Blouse',
      status: 'Ready',
      deliveryDate: 'Today',
      price: '₹1,200'
    },
    {
      id: '#ORD-879',
      customerName: 'Amit Patel',
      customerImg: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&q=80',
      itemType: 'Kurta Pajama',
      status: 'Stitching',
      deliveryDate: 'Oct 28, 2025',
      price: '₹2,500'
    },
    {
      id: '#ORD-875',
      customerName: 'Anjali Gupta',
      customerImg: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80',
      itemType: 'Anarkali Suit',
      status: 'Delivered',
      deliveryDate: 'Oct 20, 2025',
      price: '₹4,500'
    }
  ];

  const filteredOrders = orders.filter(order => {
    if (activeTab === 'All') return true;
    if (activeTab === 'In Progress') return ['In Progress', 'Cutting', 'Stitching'].includes(order.status);
    if (activeTab === 'Pending Delivery') return order.status === 'Ready';
    if (activeTab === 'Completed') return order.status === 'Delivered';
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-50 text-blue-600 border-blue-100';
      case 'Cutting': return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'Stitching': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'Ready': return 'bg-green-50 text-green-600 border-green-100';
      case 'Delivered': return 'bg-gray-100 text-gray-600 border-gray-200';
      default: return 'bg-gray-50 text-gray-600 border-gray-100';
    }
  };

  const getItemIcon = (type: string) => {
    if (type.includes('Lehenga') || type.includes('Anarkali')) return '👗';
    if (type.includes('Suit') || type.includes('Coat')) return '🧥';
    if (type.includes('Kurta')) return '👕';
    if (type.includes('Blouse')) return '👚';
    return '🧵';
  };

  return (
    <div className="bg-[#F5F7FB] min-h-screen pb-24 animate-fade-in relative">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-4 pb-8 rounded-b-[2rem] shadow-lg sticky top-0 z-40">
        <div className="flex items-center justify-between text-white mb-4">
          <button onClick={onBack} className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
             </svg>
          </button>
          <h1 className="text-lg font-bold tracking-wide">Active Orders</h1>
          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
             </svg>
          </button>
        </div>
        
        {/* Tabs */}
        <div className="flex justify-between bg-white/10 p-1 rounded-xl backdrop-blur-sm overflow-x-auto no-scrollbar">
            {['All', 'In Progress', 'Pending Delivery', 'Completed'].map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab as OrderStatus)}
                    className={`flex-1 min-w-fit px-3 py-2 text-xs font-bold rounded-lg transition-all ${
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
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-3xl mb-4">📂</div>
                  <h3 className="font-bold text-gray-900">No Orders Found</h3>
                  <p className="text-sm text-gray-500 mt-1">Try changing the filter or add a new order.</p>
              </div>
          ) : (
              filteredOrders.map((order) => (
                  <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group cursor-pointer relative overflow-hidden">
                      <div className="flex justify-between items-start mb-3">
                          <span className="text-[10px] font-bold text-gray-400 bg-gray-50 px-2 py-1 rounded-md">{order.id}</span>
                          <span className={`text-[10px] font-bold px-2 py-1 rounded-full border ${getStatusColor(order.status)}`}>
                              {order.status}
                          </span>
                      </div>
                      
                      <div className="flex items-center gap-4 mb-4">
                          <img src={order.customerImg} alt={order.customerName} className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-50" />
                          <div>
                              <h3 className="text-sm font-bold text-gray-900">{order.customerName}</h3>
                              <div className="flex items-center gap-1.5 mt-0.5">
                                  <span className="text-sm">{getItemIcon(order.itemType)}</span>
                                  <p className="text-xs text-gray-500 font-medium">{order.itemType}</p>
                              </div>
                          </div>
                          <div className="ml-auto text-right">
                              <p className="text-sm font-bold text-gray-900">{order.price}</p>
                              <p className="text-[10px] text-gray-400">Total</p>
                          </div>
                      </div>
                      
                      <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
                          <div className="flex items-center gap-1.5 text-gray-500">
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                              <span className="text-xs font-medium">Delivery: <span className="text-gray-900 font-semibold">{order.deliveryDate}</span></span>
                          </div>
                          <button className="text-xs font-bold text-indigo-600 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                              View Details
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                          </button>
                      </div>
                  </div>
              ))
          )}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={onNavigateToNewOrder}
        className="fixed bottom-6 right-5 w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-2xl shadow-xl shadow-blue-500/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-50 ring-4 ring-[#F5F7FB]"
      >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
      </button>

    </div>
  );
};
