
import React, { useState, useRef } from 'react';

interface OffersPromotionViewProps {
  onBack: () => void;
}

type Step = 'create' | 'customers' | 'preview';

interface Customer {
  id: number;
  name: string;
  phone: string;
  avatar: string;
  type: 'VIP' | 'Regular' | 'New';
}

export const OffersPromotionView: React.FC<OffersPromotionViewProps> = ({ onBack }) => {
  const [step, setStep] = useState<Step>('create');
  
  // Offer Data
  const [offerTitle, setOfferTitle] = useState('');
  const [offerDesc, setOfferDesc] = useState('');
  const [discount, setDiscount] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [offerImage, setOfferImage] = useState<string | null>(null);
  
  // Customer Selection
  const [selectedCustomers, setSelectedCustomers] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'All' | 'VIP' | 'Regular'>('All');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const customers: Customer[] = [
    { id: 1, name: 'Sara Khan', phone: '+91 98765 43210', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80', type: 'VIP' },
    { id: 2, name: 'Rahul Verma', phone: '+91 91234 56789', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80', type: 'Regular' },
    { id: 3, name: 'Priya Singh', phone: '+91 88997 76655', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80', type: 'VIP' },
    { id: 4, name: 'Amit Patel', phone: '+91 77665 54433', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&q=80', type: 'Regular' },
    { id: 5, name: 'Anjali Gupta', phone: '+91 66554 43322', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&q=80', type: 'New' },
  ];

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => setOfferImage(ev.target?.result as string);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const toggleCustomer = (id: number) => {
    if (selectedCustomers.includes(id)) {
      setSelectedCustomers(selectedCustomers.filter(cId => cId !== id));
    } else {
      setSelectedCustomers([...selectedCustomers, id]);
    }
  };

  const selectAll = () => {
    if (selectedCustomers.length === filteredCustomers.length) {
      setSelectedCustomers([]);
    } else {
      setSelectedCustomers(filteredCustomers.map(c => c.id));
    }
  };

  const filteredCustomers = customers.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || c.phone.includes(searchQuery);
    const matchesFilter = filter === 'All' || c.type === filter;
    return matchesSearch && matchesFilter;
  });

  const handleShare = (platform: string) => {
    alert(`Sharing offer to ${selectedCustomers.length} customers via ${platform}!`);
    // Logic to integrate with actual sharing APIs would go here
  };

  return (
    <div className="bg-[#F5F7FB] min-h-screen pb-24 animate-fade-in relative flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-indigo-500 to-violet-600 px-4 py-4 pb-8 rounded-b-[2rem] shadow-lg sticky top-0 z-40">
        <div className="flex items-center justify-between text-white">
          <button onClick={onBack} className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md border border-white/10">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
             </svg>
          </button>
          <h1 className="text-lg font-bold tracking-wide">Offers & Promotions</h1>
          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors backdrop-blur-md border border-white/10">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
             </svg>
          </button>
        </div>
        
        {/* Progress Steps */}
        <div className="flex items-center justify-between px-8 mt-4 relative">
             <div className="absolute top-1/2 left-0 w-full h-0.5 bg-indigo-400 -z-0 opacity-50"></div>
             {['create', 'customers', 'preview'].map((s, idx) => {
                 const stepIdx = ['create', 'customers', 'preview'].indexOf(step);
                 const isActive = stepIdx >= idx;
                 return (
                     <div key={s} className="relative z-10 flex flex-col items-center gap-1">
                         <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${isActive ? 'bg-white text-indigo-600 border-white' : 'bg-indigo-600 text-white border-indigo-400'}`}>
                             {idx + 1}
                         </div>
                         <span className={`text-[10px] font-medium uppercase ${isActive ? 'text-white' : 'text-indigo-200'}`}>
                             {s}
                         </span>
                     </div>
                 )
             })}
        </div>
      </div>

      <div className="px-5 -mt-6 relative z-30 flex-1 flex flex-col">
        
        {/* STEP 1: CREATE OFFER */}
        {step === 'create' && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-5 animate-fade-in">
                <h2 className="text-lg font-bold text-gray-900">Create New Offer</h2>
                
                {/* Image Upload */}
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-40 rounded-xl border-2 border-dashed border-gray-300 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 hover:border-indigo-400 transition-all overflow-hidden relative group"
                >
                    {offerImage ? (
                        <>
                            <img src={offerImage} alt="Offer" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-white text-xs font-bold bg-black/50 px-3 py-1 rounded-full">Change Image</span>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mb-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                            </div>
                            <span className="text-sm font-bold text-gray-500">Upload Offer Image</span>
                        </>
                    )}
                    <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Offer Title</label>
                        <input 
                            type="text" 
                            value={offerTitle}
                            onChange={(e) => setOfferTitle(e.target.value)}
                            placeholder="e.g. Diwali Dhamaka Sale"
                            className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Description</label>
                        <textarea 
                            rows={3}
                            value={offerDesc}
                            onChange={(e) => setOfferDesc(e.target.value)}
                            placeholder="Get 20% off on all stitching..."
                            className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-indigo-500 resize-none"
                        ></textarea>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Discount / Offer</label>
                            <input 
                                type="text" 
                                value={discount}
                                onChange={(e) => setDiscount(e.target.value)}
                                placeholder="20% OFF"
                                className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-bold text-green-600 focus:outline-none focus:border-indigo-500"
                            />
                        </div>
                        <div>
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Valid Till</label>
                            <input 
                                type="date" 
                                value={expiryDate}
                                onChange={(e) => setExpiryDate(e.target.value)}
                                className="w-full mt-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:border-indigo-500"
                            />
                        </div>
                    </div>
                </div>

                <button 
                    onClick={() => setStep('customers')}
                    disabled={!offerTitle}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    Next: Select Customers
                </button>
            </div>
        )}

        {/* STEP 2: SELECT CUSTOMERS */}
        {step === 'customers' && (
            <div className="space-y-4 animate-fade-in flex-1 flex flex-col">
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900 mb-3">Select Audience</h2>
                    
                    {/* Search & Filter */}
                    <div className="space-y-3">
                         <div className="relative">
                            <input 
                                type="text" 
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search customers..."
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm font-medium focus:outline-none focus:border-indigo-500"
                            />
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-3.5 top-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </div>
                        <div className="flex gap-2">
                             {['All', 'VIP', 'Regular'].map(f => (
                                 <button
                                     key={f}
                                     onClick={() => setFilter(f as any)}
                                     className={`flex-1 py-1.5 text-xs font-bold rounded-lg border transition-all ${filter === f ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-white border-gray-200 text-gray-500'}`}
                                 >
                                     {f}
                                 </button>
                             ))}
                        </div>
                    </div>
                </div>
                
                {/* Customer List */}
                <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex-1 overflow-hidden flex flex-col">
                     <div className="flex justify-between items-center mb-3">
                         <span className="text-xs font-bold text-gray-500">{selectedCustomers.length} Selected</span>
                         <button onClick={selectAll} className="text-xs font-bold text-blue-600">
                             {selectedCustomers.length === filteredCustomers.length ? 'Deselect All' : 'Select All'}
                         </button>
                     </div>
                     
                     <div className="flex-1 overflow-y-auto pr-2 space-y-2">
                         {filteredCustomers.map(customer => (
                             <div 
                                key={customer.id}
                                onClick={() => toggleCustomer(customer.id)}
                                className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${selectedCustomers.includes(customer.id) ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-gray-100 hover:bg-gray-50'}`}
                             >
                                 <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${selectedCustomers.includes(customer.id) ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-gray-300'}`}>
                                     {selectedCustomers.includes(customer.id) && <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                                 </div>
                                 <img src={customer.avatar} alt={customer.name} className="w-10 h-10 rounded-full object-cover" />
                                 <div className="flex-1">
                                     <h4 className="text-sm font-bold text-gray-900">{customer.name}</h4>
                                     <div className="flex items-center gap-2">
                                         <p className="text-xs text-gray-500">{customer.phone}</p>
                                         {customer.type === 'VIP' && <span className="text-[9px] font-bold bg-yellow-100 text-yellow-700 px-1.5 rounded">VIP</span>}
                                     </div>
                                 </div>
                             </div>
                         ))}
                     </div>
                </div>

                <div className="flex gap-3 pt-2">
                     <button 
                        onClick={() => setStep('create')}
                        className="flex-1 py-3.5 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl"
                     >
                        Back
                     </button>
                     <button 
                        onClick={() => setStep('preview')}
                        disabled={selectedCustomers.length === 0}
                        className="flex-[2] py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
                     >
                        Next: Preview
                     </button>
                </div>
            </div>
        )}

        {/* STEP 3: PREVIEW & SHARE */}
        {step === 'preview' && (
            <div className="space-y-5 animate-fade-in flex-1 flex flex-col">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex-1 flex flex-col">
                     <h2 className="text-lg font-bold text-gray-900 mb-4 text-center">Preview Offer</h2>
                     
                     {/* Offer Card Preview */}
                     <div className="border border-gray-200 rounded-xl overflow-hidden shadow-md max-w-xs mx-auto w-full bg-white">
                         <div className="relative h-48 bg-gray-100">
                             {offerImage ? (
                                 <img src={offerImage} alt="Offer" className="w-full h-full object-cover" />
                             ) : (
                                 <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                                     No Image
                                 </div>
                             )}
                             {discount && (
                                 <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                     {discount}
                                 </div>
                             )}
                         </div>
                         <div className="p-4">
                             <h3 className="text-lg font-bold text-gray-900 mb-1">{offerTitle || 'Offer Title'}</h3>
                             <p className="text-xs text-gray-500 mb-3">{offerDesc || 'Offer details will appear here...'}</p>
                             <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                                 <span className="text-xs text-gray-400 font-medium">Valid until: {expiryDate || 'No date'}</span>
                                 <button className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg">Book Now</button>
                             </div>
                         </div>
                     </div>
                     
                     <p className="text-center text-xs text-gray-500 mt-6 mb-2 font-medium">Ready to send to {selectedCustomers.length} customers?</p>

                     <div className="grid grid-cols-1 gap-3 mt-auto">
                         <button onClick={() => handleShare('WhatsApp')} className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#25D366] text-white font-bold rounded-xl shadow-lg shadow-green-500/20 hover:bg-[#20bd5a] transition-colors">
                             <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                             Send via WhatsApp
                         </button>
                         <button onClick={() => handleShare('SMS')} className="flex items-center justify-center gap-2 w-full py-3.5 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-colors">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                             Send via SMS
                         </button>
                     </div>
                </div>

                <button 
                    onClick={() => setStep('customers')}
                    className="w-full py-3.5 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl"
                >
                   Back to Selection
                </button>
            </div>
        )}

      </div>
    </div>
  );
};
