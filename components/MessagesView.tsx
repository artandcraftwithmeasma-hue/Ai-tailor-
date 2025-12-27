
import React, { useState } from 'react';

export const MessagesView: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filters = ['All', 'Unread', 'Orders', 'Ads', 'Support'];

  const messages = [
    {
      id: 1,
      name: 'Sara Khan',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
      message: 'Hi Asma, is my bridal lehenga ready for trial? I can come tomorrow evening.',
      time: '10:30 AM',
      unread: 2,
      tag: 'Order #ORD-890',
      tagColor: 'bg-purple-50 text-purple-600',
      online: true,
    },
    {
      id: 2,
      name: 'Rahul Verma',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
      message: 'Can you share the fabric cost for a 3-piece suit? I need it urgently.',
      time: 'Yesterday',
      unread: 0,
      tag: 'Inquiry',
      tagColor: 'bg-blue-50 text-blue-600',
      online: false,
    },
    {
      id: 3,
      name: 'Priya Singh',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
      message: 'The fitting is perfect! Thank you so much. Will share photos soon.',
      time: 'Yesterday',
      unread: 0,
      tag: 'Feedback',
      tagColor: 'bg-green-50 text-green-600',
      online: true,
    },
    {
      id: 4,
      name: 'Local Ad Support',
      avatar: 'https://ui-avatars.com/api/?name=Ad+Support&background=0D8ABC&color=fff',
      message: 'Your recent ad campaign "Summer Sale" has reached 5,000 views!',
      time: '2 days ago',
      unread: 1,
      tag: 'Ads',
      tagColor: 'bg-orange-50 text-orange-600',
      online: false,
      isSystem: true,
    },
    {
      id: 5,
      name: 'Amit Patel',
      avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&q=80',
      message: 'Please update the delivery address to my office location.',
      time: '3 days ago',
      unread: 0,
      tag: 'Order #ORD-882',
      tagColor: 'bg-purple-50 text-purple-600',
      online: false,
    }
  ];

  return (
    <div className="bg-[#F5F7FB] min-h-screen pb-24 animate-fade-in relative">
      {/* Top Bar */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-gray-200 px-5 py-4 flex items-center justify-between z-40">
        <div>
           <h1 className="text-xl font-bold text-gray-900">Messages</h1>
           <p className="text-xs text-gray-500 font-medium">3 Unread conversations</p>
        </div>
        <div className="flex items-center gap-3">
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors relative">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-2 right-2.5 h-2 w-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            </button>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            </button>
        </div>
      </div>

      {/* Tabs / Filters */}
      <div className="bg-white border-b border-gray-100 px-5 py-3">
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {filters.map((filter) => (
                <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                        activeFilter === filter
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                    }`}
                >
                    {filter}
                </button>
            ))}
        </div>
      </div>

      {/* Message List */}
      <div className="p-2 space-y-1">
          {messages.map((msg) => (
              <div key={msg.id} className="bg-white p-4 rounded-xl active:bg-gray-50 transition-colors cursor-pointer border-b border-gray-50 last:border-0 flex gap-4 relative group">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                      <img src={msg.avatar} alt={msg.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-50" />
                      {msg.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 pr-8">
                      <div className="flex justify-between items-baseline mb-0.5">
                          <h4 className="text-sm font-bold text-gray-900 truncate">
                              {msg.name} 
                              {msg.isSystem && <span className="ml-1 text-[10px] bg-gray-100 text-gray-500 px-1 py-0.5 rounded border border-gray-200">BOT</span>}
                          </h4>
                          <span className="text-[10px] text-gray-400 font-medium whitespace-nowrap">{msg.time}</span>
                      </div>
                      
                      <div className="flex items-center gap-2 mb-1">
                          {msg.tag && (
                              <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${msg.tagColor}`}>
                                  {msg.tag}
                              </span>
                          )}
                      </div>

                      <p className={`text-xs truncate leading-relaxed ${msg.unread > 0 ? 'text-gray-900 font-semibold' : 'text-gray-500'}`}>
                          {msg.message}
                      </p>
                  </div>

                  {/* Unread Badge */}
                  {msg.unread > 0 && (
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col items-end gap-1">
                          <div className="w-5 h-5 bg-blue-600 text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-sm">
                              {msg.unread}
                          </div>
                      </div>
                  )}
              </div>
          ))}
      </div>

      {/* FAB: New Message */}
      <button className="fixed bottom-24 right-5 w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-600 text-white rounded-2xl shadow-xl shadow-blue-500/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform z-50">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
      </button>

    </div>
  );
};
