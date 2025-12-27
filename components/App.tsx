
import React, { useState } from 'react';
import { DashboardHome } from './DashboardHome';
import { ToolsView } from './ToolsView';
import { TailoringOrderWorkflow } from './TailoringOrderWorkflow';
import { AutoMeasurement } from './AutoMeasurement';
import { SocialPostCreator } from './SocialPostCreator';
import { AppIconGenerator } from './AppIconGenerator';
import { FabricVisualizer } from './FabricVisualizer';
import { ProfileView } from './ProfileView';
import { AnalyticsView } from './AnalyticsView';
import { MessagesView } from './MessagesView';
import { KarigarProfileView } from './KarigarProfileView';
import { ActiveOrdersView } from './ActiveOrdersView';
import { PendingOrdersView } from './PendingOrdersView';
import { RevenueView } from './RevenueView';
import { CustomerListView } from './CustomerListView';
import { AddNewCustomerView } from './AddNewCustomerView';
import { OffersPromotionView } from './OffersPromotionView';

type AppTab = 'home' | 'analytics' | 'create' | 'messages' | 'profile' | 'tailoring-order' | 'auto-measurement' | 'social-creator' | 'app-icon-generator' | 'karigar-profile' | 'fabric-visualizer' | 'active-orders' | 'pending-orders' | 'revenue' | 'customers' | 'add-customer' | 'offers-promotion';

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<AppTab>('home');

  const showHeader = ['home', 'analytics', 'create', 'messages', 'profile'].includes(currentTab);
  const showBottomNav = ['home', 'analytics', 'create', 'messages', 'profile'].includes(currentTab);

  return (
    <div className="min-h-screen bg-[#F5F7FB] relative overflow-hidden font-sans text-gray-900">
      
      {/* Top Bar / Header */}
      {showHeader && currentTab !== 'profile' && currentTab !== 'messages' && (
        <header className="bg-white/80 backdrop-blur-md px-5 py-3 flex items-center justify-between sticky top-0 z-50 border-b border-gray-100/50">
            <div className="flex items-center gap-2">
                <div className="bg-gradient-to-tr from-indigo-500 to-violet-500 text-white p-2 rounded-xl shadow-md shadow-blue-500/20 relative overflow-hidden group">
                     {/* Implemented Logo: AI Tailor Fit (Collar + Tape + AI Node) */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 relative z-10" viewBox="0 0 24 24" fill="currentColor">
                        {/* Collar */}
                        <path d="M12 2L8.5 6H15.5L12 2Z" />
                        {/* Shoulders / Body Outline */}
                        <path d="M4 6C2.9 6 2 6.9 2 8V20C2 21.1 2.9 22 4 22H20C21.1 22 22 21.1 22 20V8C22 6.9 21.1 6 20 6H16L12 2L8 6H4ZM12 8C13.65 8 15 9.35 15 11C15 12.65 13.65 14 12 14C10.35 14 9 12.65 9 11C9 9.35 10.35 8 12 8Z" opacity="0.9" fillRule="evenodd"/>
                        {/* Measuring Tape Curve / Circuit */}
                        <path d="M4 14C4 14 7 18 12 18C17 18 20 14 20 14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.6"/>
                        {/* AI Node Center */}
                        <circle cx="12" cy="11" r="2" fill="white" />
                    </svg>
                    <div className="absolute inset-0 bg-white/20 blur-sm transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                </div>
                <h1 className="text-xl font-extrabold tracking-tight text-gray-900">AI Tailor Fit</h1>
            </div>
            
            <div className="flex items-center gap-3">
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                       <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                </button>
                <button className="relative p-2 text-gray-500 hover:bg-gray-50 rounded-full transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.414L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                    </svg>
                    <span className="absolute top-2 right-2.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
                </button>
                <div onClick={() => setCurrentTab('profile')} className="h-9 w-9 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm ring-2 ring-white shadow-md cursor-pointer">
                    AS
                </div>
            </div>
        </header>
      )}

      {/* Main Content Area */}
      <main className={`container mx-auto max-w-lg px-0 ${showBottomNav ? 'pb-6' : ''}`}>
        {currentTab === 'home' && <DashboardHome onNavigate={(tab) => setCurrentTab(tab)} />}
        {currentTab === 'create' && <ToolsView />}
        {currentTab === 'tailoring-order' && <TailoringOrderWorkflow onBack={() => setCurrentTab('home')} onOpenAutoMeasure={() => setCurrentTab('auto-measurement')} />}
        {currentTab === 'auto-measurement' && <AutoMeasurement onBack={() => setCurrentTab('home')} onApply={(m) => { console.log(m); setCurrentTab('tailoring-order'); }} />}
        {currentTab === 'social-creator' && <SocialPostCreator onBack={() => setCurrentTab('home')} />}
        {currentTab === 'app-icon-generator' && <AppIconGenerator onBack={() => setCurrentTab('home')} />}
        {currentTab === 'fabric-visualizer' && <FabricVisualizer onBack={() => setCurrentTab('home')} />}
        {currentTab === 'profile' && <ProfileView />}
        {currentTab === 'analytics' && <AnalyticsView />}
        {currentTab === 'messages' && <MessagesView />}
        {currentTab === 'karigar-profile' && <KarigarProfileView onBack={() => setCurrentTab('home')} />}
        {currentTab === 'active-orders' && <ActiveOrdersView onBack={() => setCurrentTab('home')} onNavigateToNewOrder={() => setCurrentTab('tailoring-order')} />}
        {currentTab === 'pending-orders' && <PendingOrdersView onBack={() => setCurrentTab('home')} onNavigateToNewOrder={() => setCurrentTab('tailoring-order')} />}
        {currentTab === 'revenue' && <RevenueView onBack={() => setCurrentTab('home')} />}
        {currentTab === 'customers' && <CustomerListView onBack={() => setCurrentTab('home')} onAddNew={() => setCurrentTab('add-customer')} />}
        {currentTab === 'add-customer' && <AddNewCustomerView onBack={() => setCurrentTab('customers')} />}
        {currentTab === 'offers-promotion' && <OffersPromotionView onBack={() => setCurrentTab('home')} />}
      </main>

      {/* Bottom Navigation */}
      {showBottomNav && (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-3 flex justify-between items-end pb-6 shadow-[0_-4px_20px_rgba(0,0,0,0.03)] z-50">
            <button 
            onClick={() => setCurrentTab('home')}
            className={`flex flex-col items-center gap-1 transition-colors min-w-[50px] ${currentTab === 'home' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
            </svg>
            <span className="text-[10px] font-bold">Home</span>
            </button>

            <button 
            onClick={() => setCurrentTab('analytics')}
            className={`flex flex-col items-center gap-1 transition-colors min-w-[50px] ${currentTab === 'analytics' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
            </svg>
            <span className="text-[10px] font-medium">Analytics</span>
            </button>

            {/* Floating Action Button (New Order) */}
            <div className="relative -top-8 px-1">
            <button 
                onClick={() => setCurrentTab('tailoring-order')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-5 py-4 rounded-2xl shadow-xl shadow-blue-500/40 transition-all active:scale-95 flex items-center justify-center gap-2 ring-4 ring-[#F5F7FB]"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                    {/* Tailor Icon: Collar + Tape + Node */}
                    <path d="M12 2L8.5 6H15.5L12 2Z" />
                    <path d="M4 6C2.9 6 2 6.9 2 8V20C2 21.1 2.9 22 4 22H20C21.1 22 22 21.1 22 20V8C22 6.9 21.1 6 20 6H16L12 2L8 6H4ZM12 8C13.65 8 15 9.35 15 11C15 12.65 13.65 14 12 14C10.35 14 9 12.65 9 11C9 9.35 10.35 8 12 8Z" opacity="0.9" fillRule="evenodd"/>
                    <path d="M4 14C4 14 7 18 12 18C17 18 20 14 20 14" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.8"/>
                    <circle cx="12" cy="11" r="2" fill="white" />
                </svg>
                <span className="font-bold text-xs whitespace-nowrap tracking-wide">New Order</span>
            </button>
            </div>

            <button 
            onClick={() => setCurrentTab('messages')}
            className={`flex flex-col items-center gap-1 transition-colors min-w-[50px] ${currentTab === 'messages' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z" clipRule="evenodd" />
            </svg>
            <span className="text-[10px] font-medium">Messages</span>
            </button>

            <button 
            onClick={() => setCurrentTab('profile')}
            className={`flex flex-col items-center gap-1 transition-colors min-w-[50px] ${currentTab === 'profile' ? 'text-indigo-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
            </svg>
            <span className="text-[10px] font-medium">Profile</span>
            </button>
        </nav>
      )}
    </div>
  );
};

export default App;
