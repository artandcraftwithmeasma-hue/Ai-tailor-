
import React, { useState, useRef } from 'react';
import { initiateStripePayment } from '../services/paymentService';

interface TailoringOrderWorkflowProps {
  onBack: () => void;
  onOpenAutoMeasure: () => void;
}

type MeasurementCategory = 'Shirt' | 'Pant' | 'Kurta' | 'Pajama' | 'Coat' | 'Blazer' | 'Custom';
type OrderStatus = 'Confirmed' | 'Stitching' | 'Ready' | 'Delivered';

export const TailoringOrderWorkflow: React.FC<TailoringOrderWorkflowProps> = ({ onBack, onOpenAutoMeasure }) => {
  const [activeTab, setActiveTab] = useState<MeasurementCategory>('Shirt');
  const [orderId, setOrderId] = useState('#ORD-2024-089');
  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [fabricCost, setFabricCost] = useState('');
  const [advancePayment, setAdvancePayment] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [deliveryCharges, setDeliveryCharges] = useState('');
  const [isLocalAdEnabled, setIsLocalAdEnabled] = useState(false);
  
  // Fabric State
  const [fabricType, setFabricType] = useState('Cotton');
  const [fabricColor, setFabricColor] = useState('Blue');
  const [showFabricTypePicker, setShowFabricTypePicker] = useState(false);
  
  const [customMeasurements, setCustomMeasurements] = useState<string[]>(['Full Length', 'Waist', 'Sleeve']);
  const [isAddingField, setIsAddingField] = useState(false);
  const [newFieldName, setNewFieldName] = useState('');

  const [measurementValues, setMeasurementValues] = useState<Record<string, string>>({});

  const [fabricPhotos, setFabricPhotos] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [customerPhoto, setCustomerPhoto] = useState<string | null>(null);
  const customerPhotoInputRef = useRef<HTMLInputElement>(null);
  
  // AI Measurement State
  const [showAiScanner, setShowAiScanner] = useState(false);
  const [aiScanImage, setAiScanImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const aiScanInputRef = useRef<HTMLInputElement>(null);

  // Payment & Status State
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [paymentStatus, setPaymentStatus] = useState<'Pending' | 'Paid'>('Pending');
  const [advancePaid, setAdvancePaid] = useState(false);
  const [orderStatus, setOrderStatus] = useState<OrderStatus>('Confirmed');

  // Mock Payment Processing State
  const [isPaymentProcessing, setIsPaymentProcessing] = useState(false);
  const [processingType, setProcessingType] = useState<'advance' | 'final' | null>(null);
  const [paymentFeedback, setPaymentFeedback] = useState<{type: 'success' | 'error', message: string} | null>(null);

  // Draft State
  const [isDraftSaved, setIsDraftSaved] = useState(false);
  
  // Order Saving State
  const [isSavingOrder, setIsSavingOrder] = useState(false);

  // Total includes fabric cost + delivery charges
  const totalCost = parseFloat(fabricCost || '0') + parseFloat(deliveryCharges || '0');
  const pendingAmount = (totalCost - parseFloat(advancePayment || '0')).toFixed(2);
  
  const categories: MeasurementCategory[] = ['Shirt', 'Pant', 'Kurta', 'Pajama', 'Coat', 'Blazer', 'Custom'];
  const orderSteps: OrderStatus[] = ['Confirmed', 'Stitching', 'Ready', 'Delivered'];
  
  const fabricColors = [
      { name: 'Red', hex: '#EF4444' },
      { name: 'Blue', hex: '#3B82F6' },
      { name: 'Green', hex: '#10B981' },
      { name: 'Yellow', hex: '#F59E0B' },
      { name: 'Black', hex: '#111827' },
      { name: 'White', hex: '#F9FAFB', border: true },
      { name: 'Pink', hex: '#EC4899' },
      { name: 'Purple', hex: '#8B5CF6' },
  ];

  const fabricTypes = ['Cotton', 'Silk', 'Linen', 'Wool', 'Synthetic', 'Velvet', 'Denim', 'Chiffon'];

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      const fileArray = Array.from(files);
      const fileReaders = fileArray.map(file => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file as Blob);
        });
      });

      Promise.all(fileReaders).then(results => {
        setFabricPhotos(prev => [...prev, ...results]);
      });
      
      // Reset input value to allow selecting same file again if needed
      event.target.value = '';
    }
  };

  const removeFabricPhoto = (index: number) => {
    setFabricPhotos(prev => prev.filter((_, i) => i !== index));
  };

  const handleCustomerPhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setCustomerPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAiScanUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setAiScanImage(reader.result as string);
            startAiSimulation();
        };
        reader.readAsDataURL(file);
    }
  };

  const startAiSimulation = () => {
      setIsScanning(true);
      setTimeout(() => {
          setIsScanning(false);
          populateMeasurements();
      }, 2500);
  };

  const populateMeasurements = () => {
      // Mock data generation based on active tab
      const newValues: Record<string, string> = { ...measurementValues };
      
      if (activeTab === 'Shirt') {
          newValues['Length'] = '28.5';
          newValues['Chest'] = '40';
          newValues['Shoulder'] = '18';
          newValues['Sleeves'] = '24.5';
          newValues['Collar'] = '16';
          newValues['Waist'] = '34';
      } else if (activeTab === 'Pant') {
          newValues['Length'] = '40';
          newValues['Waist'] = '34';
          newValues['Hip'] = '41';
          newValues['Thigh'] = '24';
          newValues['Bottom'] = '14';
          newValues['Knee'] = '18';
      } else {
          // Generic fill for other types
          getMeasurementsForCategory(activeTab).forEach(label => {
             newValues[label] = (Math.floor(Math.random() * 20) + 15).toString();
          });
      }
      setMeasurementValues(newValues);
  };

  const handleAddToCalendar = () => {
    if (!deliveryDate) return;
    
    const title = `Tailoring Delivery: ${customerName || 'Order'}`;
    const dateStr = deliveryDate.replace(/-/g, '');
    const start = `${dateStr}T100000`; 
    const end = `${dateStr}T110000`;
    
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
BEGIN:VEVENT
SUMMARY:${title}
DTSTART:${start}
DTEND:${end}
DESCRIPTION:Pickup your tailoring order for ${customerName || 'Customer'}.
LOCATION:Aamen Tailor Shop
END:VEVENT
END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'tailor_delivery.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOnlinePayment = async (type: 'advance' | 'final') => {
    const amount = type === 'advance' ? parseFloat(advancePayment) : parseFloat(pendingAmount);
    if (!amount || amount <= 0) return;

    setIsPaymentProcessing(true);
    setProcessingType(type);
    setPaymentFeedback(null);

    try {
        const description = type === 'advance' 
            ? `Advance for ${customerName || 'Customer'}` 
            : `Balance for ${customerName || 'Customer'}`;
            
        const result = await initiateStripePayment(amount, description);

        if (result.success) {
            if (type === 'advance') {
                setAdvancePaid(true);
            } else {
                setPaymentStatus('Paid');
            }
            setPaymentFeedback({
                type: 'success',
                message: type === 'advance' 
                    ? `Advance Payment Successful! Txn: ${result.transactionId}`
                    : `Final Payment Successful! Txn: ${result.transactionId}`
            });
        } else {
            setPaymentFeedback({
                type: 'error',
                message: result.error || "Payment Declined."
            });
        }
    } catch (error) {
        setPaymentFeedback({
            type: 'error',
            message: "An unexpected network error occurred."
        });
    } finally {
        setIsPaymentProcessing(false);
        setProcessingType(null);
    }
  };

  const handlePrint = () => {
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Order Receipt - ${orderId}</title>
          <style>
            body { font-family: 'Inter', sans-serif; padding: 20px; max-width: 400px; margin: 0 auto; color: #333; }
            .header { text-align: center; margin-bottom: 20px; border-bottom: 2px dashed #ddd; padding-bottom: 15px; }
            .logo { font-size: 24px; font-weight: 800; color: #333; margin-bottom: 5px; }
            .meta { font-size: 12px; color: #666; }
            .section { margin-bottom: 20px; }
            .section-title { font-size: 12px; font-weight: bold; text-transform: uppercase; color: #888; border-bottom: 1px solid #eee; padding-bottom: 5px; margin-bottom: 10px; }
            .row { display: flex; justify-content: space-between; font-size: 14px; margin-bottom: 8px; }
            .total { font-weight: bold; font-size: 16px; border-top: 2px solid #333; padding-top: 10px; margin-top: 10px; }
            .footer { text-align: center; font-size: 11px; color: #888; margin-top: 40px; border-top: 1px solid #eee; padding-top: 10px; }
            .badge { background: #eee; padding: 2px 6px; border-radius: 4px; font-size: 10px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="logo">Aamen Tailor</div>
            <div class="meta">Order Receipt</div>
            <div class="meta">${orderId} • ${new Date().toLocaleDateString()}</div>
          </div>
          
          <div class="section">
            <div class="section-title">Customer Details</div>
            <div class="row"><span>Name</span> <span>${customerName || 'Walk-in Customer'}</span></div>
            <div class="row"><span>Mobile</span> <span>${mobileNumber || '-'}</span></div>
          </div>

          <div class="section">
            <div class="section-title">Order Details</div>
            <div class="row"><span>Item Type</span> <span>${activeTab}</span></div>
            <div class="row"><span>Fabric</span> <span>${fabricColor} ${fabricType}</span></div>
            <div class="row"><span>Delivery Date</span> <span>${deliveryDate || 'Not set'}</span></div>
            <div class="row"><span>Status</span> <span class="badge">${orderStatus}</span></div>
          </div>

          <div class="section">
            <div class="section-title">Payment Summary</div>
            <div class="row"><span>Fabric/Base Cost</span> <span>₹${fabricCost || 0}</span></div>
            <div class="row"><span>Delivery Charges</span> <span>₹${deliveryCharges || 0}</span></div>
            <div class="row total"><span>Total Amount</span> <span>₹${totalCost.toFixed(2)}</span></div>
            <div class="row"><span>Advance Paid</span> <span>- ₹${advancePayment || 0}</span></div>
            <div class="row" style="font-weight:bold; color: ${Number(pendingAmount) > 0 ? '#d32f2f' : '#388e3c'}">
                <span>Balance Due</span> <span>₹${pendingAmount}</span>
            </div>
          </div>

          <div class="footer">
            <p>Thank you for choosing Aamen Tailor!</p>
            <p>For support: +91 98765 43210</p>
          </div>
        </body>
      </html>
    `;

    const printWindow = window.open('', '_blank');
    if (printWindow) {
        printWindow.document.write(printContent);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
            printWindow.print();
        }, 250);
    }
  };

  const handleMeasurementChange = (label: string, value: string) => {
      setMeasurementValues(prev => ({ ...prev, [label]: value }));
  };
  
  const handleSaveDraft = () => {
    setIsDraftSaved(true);
    setTimeout(() => setIsDraftSaved(false), 2000);
  };
  
  const handleSaveToFolder = (silent = false) => {
      if (!customerName.trim()) {
          if (!silent) alert("Please enter customer name to create folder.");
          return;
      }
      
      const orderData = {
          orderId,
          customerName,
          mobileNumber,
          items: [{ type: activeTab, fabricType, fabricColor, cost: fabricCost }],
          measurements: measurementValues,
          deliveryDate,
          payment: {
              total: totalCost,
              advance: advancePayment,
              pending: pendingAmount,
              method: paymentMethod,
              status: paymentStatus
          }
      };

      const blob = new Blob([JSON.stringify(orderData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${customerName.replace(/\s+/g, '_')}_${orderId}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (!silent) alert(`Saved data to computer folder for: ${customerName}`);
  };

  const handleSaveOrder = () => {
      if (!customerName.trim()) {
          alert("Please enter customer name.");
          return;
      }
      setIsSavingOrder(true);
      
      // Auto-save to folder logic (silent)
      handleSaveToFolder(true);

      // Simulate API saving delay
      setTimeout(() => {
          setIsSavingOrder(false);
          alert(`Order ${orderId} saved successfully! (Copy downloaded)`);
          onBack();
      }, 1500);
  };

  const renderMeasurementInput = (label: string) => (
    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 flex flex-col gap-1 transition-all focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500">
      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide truncate">{label}</label>
      <div className="flex items-baseline justify-between">
        <input 
            type="number" 
            placeholder="0.0" 
            value={measurementValues[label] || ''}
            onChange={(e) => handleMeasurementChange(label, e.target.value)}
            className="bg-transparent text-xl font-bold text-gray-900 w-full outline-none placeholder-gray-300" 
        />
        <span className="text-[10px] text-gray-400 font-bold ml-1">IN</span>
      </div>
    </div>
  );

  const getMeasurementsForCategory = (category: MeasurementCategory) => {
    switch (category) {
      case 'Shirt': return ['Length', 'Chest', 'Shoulder', 'Sleeves', 'Collar', 'Waist'];
      case 'Pant': return ['Length', 'Waist', 'Hip', 'Thigh', 'Bottom', 'Knee'];
      case 'Kurta': return ['Length', 'Chest', 'Shoulder', 'Sleeves', 'Hip'];
      case 'Pajama': return ['Length', 'Waist', 'Hip', 'Bottom'];
      case 'Coat':
      case 'Blazer': return ['Length', 'Chest', 'Shoulder', 'Sleeves', 'Half Chest', 'Waist'];
      case 'Custom': return customMeasurements;
      default: return ['Length', 'Width'];
    }
  };

  const handleAddCustomField = () => {
    if (newFieldName.trim()) {
        setCustomMeasurements([...customMeasurements, newFieldName.trim()]);
        setNewFieldName('');
        setIsAddingField(false);
    }
  };

  return (
    <div className="bg-[#F5F7FB] min-h-screen pb-32 animate-fade-in relative z-50">
      {/* Header */}
      <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-gray-200 px-4 py-4 flex items-center justify-between z-40 shadow-sm">
        <button onClick={onBack} className="p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="text-center">
            <h1 className="text-sm font-bold text-gray-900 uppercase tracking-wide">New Order</h1>
            <p className="text-[10px] text-gray-500 font-medium">{orderId}</p>
        </div>
        <button 
            onClick={handleSaveDraft}
            disabled={isDraftSaved}
            className={`font-bold text-xs px-3 py-2 rounded-lg transition-colors flex items-center gap-1 ${isDraftSaved ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600 hover:bg-blue-100'}`}
        >
            {isDraftSaved ? (
                <>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    Saved
                </>
            ) : (
                <>
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                   </svg>
                   Save Draft
                </>
            )}
        </button>
      </div>

      <div className="p-5 space-y-6">
        
        {/* SECTION 1: Customer Details */}
        <section className="bg-white rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 space-y-4">
          <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
             <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">1</span> Customer & Fabric
          </h2>
          
          <div className="flex gap-4 items-start">
                {/* Photo */}
                <div className="flex-shrink-0 relative group">
                     <input type="file" ref={customerPhotoInputRef} onChange={handleCustomerPhotoUpload} className="hidden" accept="image/*" />
                    <div 
                        onClick={() => customerPhotoInputRef.current?.click()}
                        className="w-20 h-20 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center cursor-pointer overflow-hidden shadow-inner"
                    >
                        {customerPhoto ? (
                            <img src={customerPhoto} alt="Customer" className="w-full h-full object-cover" />
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-300" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                            </svg>
                        )}
                    </div>
                </div>

                {/* Inputs */}
                <div className="flex-1 space-y-3">
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-0 flex items-center pointer-events-none">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                            </svg>
                        </div>
                        <input 
                            type="text" 
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            className="block w-full bg-transparent border-b border-gray-200 focus:border-blue-500 text-sm font-medium py-2 pl-6 placeholder-gray-400 transition-colors" 
                            placeholder="Order ID"
                        />
                    </div>
                    <input 
                        type="text" 
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="block w-full bg-transparent border-b border-gray-200 focus:border-blue-500 text-base font-semibold py-2 placeholder-gray-400 transition-colors" 
                        placeholder="Customer Name"
                    />
                     <input 
                        type="tel" 
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        className="block w-full bg-transparent border-b border-gray-200 focus:border-blue-500 text-sm py-2 placeholder-gray-400 transition-colors" 
                        placeholder="+91 Mobile Number"
                    />
                </div>
            </div>
            
            {/* Fabric Selection Section */}
            <div className="pt-2 space-y-3">
                <div className="flex gap-3">
                    {/* Fabric Type Picker */}
                    <div className="flex-1 relative">
                        <button 
                            onClick={() => setShowFabricTypePicker(!showFabricTypePicker)}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-3 shadow-md shadow-blue-500/20 flex items-center justify-between group active:scale-[0.98] transition-all"
                        >
                             <div className="flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                                </svg>
                                <div className="text-left">
                                    <span className="block text-[10px] font-medium opacity-80 uppercase tracking-wide">Fabric Type</span>
                                    <span className="block text-sm font-bold">{fabricType}</span>
                                </div>
                             </div>
                             <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform duration-300 ${showFabricTypePicker ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                             </svg>
                        </button>
                        
                        {/* Dropdown Grid for Fabric Types */}
                        {showFabricTypePicker && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 p-2 z-30 grid grid-cols-2 gap-2 animate-fade-in">
                                {fabricTypes.map(type => (
                                    <button 
                                        key={type}
                                        onClick={() => { setFabricType(type); setShowFabricTypePicker(false); }}
                                        className={`text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                                            fabricType === type 
                                            ? 'bg-blue-50 text-blue-700' 
                                            : 'text-gray-600 hover:bg-gray-50'
                                        }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Fabric Photo Upload Button */}
                    <button 
                        onClick={() => fileInputRef.current?.click()} 
                        className="bg-white border border-gray-200 text-gray-700 px-3 rounded-xl shadow-sm hover:bg-gray-50 transition-colors flex flex-col items-center justify-center min-w-[70px] relative overflow-hidden"
                    >
                         <input type="file" ref={fileInputRef} onChange={handlePhotoUpload} className="hidden" accept="image/*" multiple />
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                         </svg>
                         <span className="text-[9px] font-bold">Upload</span>
                         {fabricPhotos.length > 0 && <div className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full border border-white"></div>}
                    </button>
                </div>

                {/* Multi-Colour Choice Selector */}
                <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                    <label className="text-[10px] text-gray-400 font-bold uppercase mb-2 block">Fabric Colour</label>
                    <div className="flex gap-3 overflow-x-auto no-scrollbar py-1 px-1">
                        {fabricColors.map((color) => (
                            <button
                                key={color.name}
                                onClick={() => setFabricColor(color.name)}
                                className={`group relative w-10 h-10 rounded-full flex-shrink-0 transition-all duration-300 ${
                                    fabricColor === color.name 
                                    ? 'ring-2 ring-offset-2 ring-blue-500 scale-110 shadow-md' 
                                    : 'ring-1 ring-black/5 hover:scale-105'
                                }`}
                                style={{ backgroundColor: color.hex }}
                                title={color.name}
                            >
                                {/* Fabric Texture Overlay */}
                                <div className="absolute inset-0 rounded-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/denim.png')]"></div>
                                
                                {fabricColor === color.name && (
                                    <div className="absolute inset-0 flex items-center justify-center text-white drop-shadow-md">
                                        <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${color.name === 'White' || color.name === 'Yellow' ? 'text-black' : 'text-white'}`} viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

             {/* Fabric Photos Preview Carousel */}
             {fabricPhotos.length > 0 && (
                <div className="mt-2 space-y-2">
                    <div className="flex items-center justify-between px-1">
                        <label className="text-[10px] text-gray-400 font-bold uppercase">Fabric Preview</label>
                        <span className="text-[10px] text-gray-400">{fabricPhotos.length} Photos</span>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                        {fabricPhotos.map((photo, index) => (
                            <div key={index} className="relative flex-shrink-0 w-24 h-24 rounded-xl overflow-hidden border border-gray-200 shadow-sm group">
                                <img src={photo} className="w-full h-full object-cover" alt={`Fabric ${index + 1}`} />
                                <button 
                                    onClick={(e) => { e.stopPropagation(); removeFabricPhoto(index); }}
                                    className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1 hover:bg-red-500 transition-colors backdrop-blur-sm opacity-0 group-hover:opacity-100"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
                                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                    </svg>
                                </button>
                            </div>
                        ))}
                        {/* Quick Add Button in Carousel */}
                        <div onClick={() => fileInputRef.current?.click()} className="flex-shrink-0 w-24 h-24 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors text-gray-400 hover:text-blue-500 hover:border-blue-300">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            <span className="text-[10px] font-bold">Add Photo</span>
                        </div>
                    </div>
                </div>
             )}
             
             {/* Billing Row */}
             <div className="flex items-center gap-3 bg-gray-50 p-3 rounded-xl border border-gray-100 mt-2">
                 <div className="flex-1">
                    <label className="text-[10px] text-gray-400 font-bold uppercase">Base Cost</label>
                    <div className="flex items-center text-gray-900 font-bold text-sm">₹<input type="number" value={fabricCost} onChange={e => setFabricCost(e.target.value)} className="w-full bg-transparent outline-none ml-0.5" placeholder="0" /></div>
                 </div>
                 <div className="w-px h-8 bg-gray-200"></div>
                 <div className="flex-1">
                    <label className="text-[10px] text-green-600 font-bold uppercase">Advance</label>
                    <div className="flex items-center text-green-700 font-bold text-sm">
                        ₹<input type="number" value={advancePayment} onChange={e => setAdvancePayment(e.target.value)} disabled={advancePaid} className="w-full bg-transparent outline-none ml-0.5 disabled:text-gray-500" placeholder="0" />
                        {advancePaid && <span className="ml-1 text-xs text-green-600">✓</span>}
                    </div>
                 </div>
                 <div className="w-px h-8 bg-gray-200"></div>
                 <div className="flex-1">
                    <label className="text-[10px] text-red-500 font-bold uppercase">Pending</label>
                    <div className={`font-bold text-sm ${paymentStatus === 'Paid' ? 'text-green-600 line-through opacity-50' : 'text-red-600'}`}>
                        ₹{pendingAmount === 'NaN' ? '0' : pendingAmount}
                    </div>
                 </div>
             </div>
        </section>

        {/* SECTION 2: Measurements */}
        <section className="bg-white rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden">
           <div className="p-5 border-b border-gray-50 flex items-center justify-between">
              <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                 <span className="w-6 h-6 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold">2</span> Measurements
              </h2>
              <button 
                onClick={() => setShowAiScanner(!showAiScanner)}
                className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-3 py-1.5 rounded-lg shadow-md shadow-blue-500/30 active:scale-95 transition-all"
              >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-[10px] font-bold tracking-wide">AI SCAN</span>
              </button>
           </div>
           
           {/* Inline AI Scanner */}
           {showAiScanner && (
               <div className="bg-purple-50 p-5 border-b border-purple-100 animate-fade-in">
                   <h3 className="text-xs font-bold text-purple-800 uppercase mb-3 flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></span>
                       AI Photo Measurement
                   </h3>
                   
                   {!aiScanImage ? (
                       <div 
                           onClick={() => aiScanInputRef.current?.click()}
                           className="border-2 border-dashed border-purple-300 rounded-xl bg-white p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-purple-50 transition-colors"
                       >
                           <input type="file" ref={aiScanInputRef} className="hidden" accept="image/*" onChange={handleAiScanUpload} />
                           <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mb-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                           </div>
                           <p className="text-xs font-bold text-gray-600">Upload Full Body Photo</p>
                           <p className="text-[10px] text-gray-400 mt-1">AI will detect measurements automatically</p>
                       </div>
                   ) : (
                       <div className="relative rounded-xl overflow-hidden bg-black aspect-video flex items-center justify-center">
                           <img src={aiScanImage} alt="Scanning" className="w-full h-full object-contain opacity-70" />
                           {isScanning ? (
                               <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                                   <div className="w-full h-1 bg-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.8)] absolute top-0 animate-[scan_1.5s_ease-in-out_infinite]"></div>
                                   <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-xs font-bold flex items-center gap-2">
                                       <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                                       Detecting {activeTab} Points...
                                   </div>
                               </div>
                           ) : (
                               <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 z-10">
                                    <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mb-2 shadow-lg shadow-green-500/30">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    <p className="text-white text-sm font-bold">Scan Complete!</p>
                                    <button 
                                        onClick={() => { setAiScanImage(null); setShowAiScanner(false); }}
                                        className="mt-3 text-[10px] font-bold text-gray-300 hover:text-white underline"
                                    >
                                        Scan Another Photo
                                    </button>
                               </div>
                           )}
                       </div>
                   )}
                   <style>{`
                        @keyframes scan {
                            0% { top: 0%; opacity: 0; }
                            15% { opacity: 1; }
                            85% { opacity: 1; }
                            100% { top: 100%; opacity: 0; }
                        }
                   `}</style>
               </div>
           )}

           {/* Tabs */}
           <div className="overflow-x-auto no-scrollbar px-5 pt-4 pb-2">
              <div className="flex gap-2">
                  {categories.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setActiveTab(cat)}
                        className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wide transition-all border ${
                            activeTab === cat 
                            ? 'bg-gray-900 text-white border-gray-900 shadow-lg shadow-gray-200' 
                            : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                        }`}
                      >
                          {cat}
                      </button>
                  ))}
              </div>
           </div>

           <div className="p-5 pt-2">
                <div className="grid grid-cols-2 gap-3">
                    {getMeasurementsForCategory(activeTab).map((label, idx) => (
                        <div key={`${activeTab}-${idx}`}>
                            {renderMeasurementInput(label)}
                        </div>
                    ))}
                    
                    {activeTab === 'Custom' && (
                       <div className="col-span-2 mt-2">
                         {!isAddingField ? (
                           <button 
                             onClick={() => setIsAddingField(true)}
                             className="w-full py-3 border border-dashed border-gray-300 rounded-xl text-gray-500 text-sm font-medium hover:border-blue-500 hover:text-blue-600 transition-all"
                           >
                             + Add Custom Field
                           </button>
                         ) : (
                            <div className="flex gap-2">
                                <input 
                                    type="text"
                                    value={newFieldName}
                                    onChange={(e) => setNewFieldName(e.target.value)}
                                    placeholder="Field Name"
                                    className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
                                    autoFocus
                                    onKeyDown={(e) => e.key === 'Enter' && handleAddCustomField()}
                                />
                                <button onClick={handleAddCustomField} className="bg-blue-600 text-white px-3 rounded-lg text-sm font-medium">Add</button>
                                <button onClick={() => { setIsAddingField(false); setNewFieldName(''); }} className="bg-gray-200 text-gray-600 px-3 rounded-lg">✕</button>
                            </div>
                         )}
                       </div>
                    )}
                </div>
           </div>
        </section>

        {/* SECTION 3: Timeline & Delivery */}
        <section className="bg-white rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 space-y-4">
             <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold">3</span> Timeline & Delivery
                </h2>
                <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-red-500 uppercase tracking-wide">Urgent Order</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-8 h-4 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[1px] after:left-[1px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-red-500"></div>
                    </label>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-3">
                 <div className="bg-gray-50 rounded-xl p-3 border border-gray-100">
                     <label className="text-[10px] text-gray-400 font-bold uppercase">Stitching Start</label>
                     <input type="date" className="block w-full bg-transparent text-xs font-semibold text-gray-700 mt-1 outline-none" />
                 </div>
                 <div className="bg-blue-50 rounded-xl p-3 border border-blue-100 flex flex-col relative group">
                     <div className="flex justify-between items-start">
                        <label className="text-[10px] text-blue-400 font-bold uppercase">Delivery Date</label>
                        <button 
                            onClick={handleAddToCalendar}
                            className="text-blue-500 hover:text-blue-700 active:scale-95 transition-transform"
                            title="Add to Calendar"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </button>
                     </div>
                     <input 
                        type="date" 
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        className="block w-full bg-transparent text-sm font-bold text-blue-900 mt-1 outline-none z-10" 
                     />
                 </div>
             </div>

             <div className="flex gap-3 pt-1">
                 <label className="flex-1 border border-gray-200 rounded-xl p-2 flex items-center justify-center gap-2 cursor-pointer has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50 transition-all">
                   <input type="radio" name="delivery" className="sr-only" defaultChecked />
                   <span className="text-lg">🏬</span>
                   <span className="text-xs font-bold text-gray-700">Pickup</span>
               </label>
               <label className="flex-1 border border-gray-200 rounded-xl p-2 flex items-center justify-center gap-2 cursor-pointer has-[:checked]:border-blue-500 has-[:checked]:bg-blue-50 transition-all">
                   <input type="radio" name="delivery" className="sr-only" />
                   <span className="text-lg">🛵</span>
                   <span className="text-xs font-bold text-gray-700">Delivery</span>
               </label>
             </div>
             
             {/* Delivery Charges Field */}
             <div className="mt-2 bg-gray-50 rounded-xl p-3 border border-gray-100 flex items-center justify-between">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Delivery Charges</label>
                <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-lg border border-gray-200 w-24">
                    <span className="text-gray-400 font-bold text-xs">₹</span>
                    <input 
                        type="number" 
                        value={deliveryCharges}
                        onChange={(e) => setDeliveryCharges(e.target.value)}
                        className="block w-full bg-transparent text-sm font-bold text-gray-900 outline-none" 
                        placeholder="0"
                    />
                </div>
             </div>
        </section>

        {/* SECTION: Local Ads Boost */}
        <section className="bg-white rounded-2xl p-1 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden">
             <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-xl">
                <div className="flex items-start justify-between">
                    <div className="flex-1">
                        <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                             <span className="text-lg">🚀</span> Local Ads Boost
                        </h2>
                        <p className="text-xs text-gray-500 mt-1 leading-relaxed">Promote this Tailoring Service Locally with AI.</p>
                    </div>
                     <label className="relative inline-flex items-center cursor-pointer ml-4">
                        <input 
                            type="checkbox" 
                            className="sr-only peer"
                            checked={isLocalAdEnabled}
                            onChange={(e) => setIsLocalAdEnabled(e.target.checked)}
                        />
                        <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                </div>
                
                {isLocalAdEnabled && (
                    <div className="mt-3 space-y-2 pt-3 border-t border-blue-100/50 animate-fade-in">
                        <div className="flex items-center gap-2">
                             <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                             </div>
                             <span className="text-xs font-semibold text-gray-700">Auto-generate Poster</span>
                        </div>
                        <div className="flex items-center gap-2">
                             <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                             </div>
                             <span className="text-xs font-semibold text-gray-700">Set 5km Location Radius</span>
                        </div>
                    </div>
                )}
             </div>
        </section>

        {/* SECTION 4: Payment & Status */}
        <section className="bg-white rounded-2xl p-5 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-gray-100 space-y-6 mb-24">
             <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs font-bold">4</span> Payment & Status
                </h2>
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide ${paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                    {paymentStatus}
                </div>
             </div>

             {/* Payment Method Selection */}
             <div className="space-y-2">
                <label className="text-[10px] text-gray-500 font-bold uppercase">Payment Method</label>
                <div className="flex gap-2">
                    {['Cash', 'UPI', 'Online'].map(method => (
                        <button 
                            key={method} 
                            onClick={() => setPaymentMethod(method)}
                            className={`flex-1 py-2.5 text-xs font-bold border rounded-lg transition-all ${
                                paymentMethod === method 
                                ? 'border-green-600 bg-green-50 text-green-700' 
                                : 'border-gray-200 text-gray-600 hover:border-gray-300'
                            }`}
                        >
                            {method}
                        </button>
                    ))}
                </div>
             </div>
             
             {/* Payment Actions */}
             <div className="flex gap-3 pt-2">
                 <button 
                    onClick={() => setPaymentStatus(prev => prev === 'Paid' ? 'Pending' : 'Paid')}
                    className={`flex-1 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors ${
                        paymentStatus === 'Paid' 
                        ? 'bg-gray-100 text-gray-500' 
                        : 'bg-green-600 text-white shadow-lg shadow-green-500/20'
                    }`}
                 >
                     {paymentStatus === 'Paid' ? 'Mark as Pending' : 'Mark as Paid (Manual)'}
                 </button>
             </div>
             
             {/* Stripe Integration UI */}
             {paymentMethod === 'Online' && (
                <div className="mt-4 border-t border-gray-100 pt-4 animate-fade-in">
                    <div className="flex justify-between items-center mb-2">
                        <label className="text-[10px] text-gray-500 font-bold uppercase">Payment Gateway</label>
                        <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-100">Secured by Stripe</span>
                    </div>

                    {/* Payment Icons Bar */}
                    <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar py-1">
                         <div className="h-9 px-3 bg-white border border-gray-200 rounded-lg flex items-center justify-center shrink-0 shadow-sm gap-1 cursor-pointer hover:border-blue-300 transition-colors" title="Google Pay">
                             <span className="font-sans font-bold text-gray-600 text-xs tracking-tight">GPay</span>
                         </div>
                         <div className="h-9 px-3 bg-white border border-gray-200 rounded-lg flex items-center justify-center shrink-0 shadow-sm gap-1 cursor-pointer hover:border-purple-300 transition-colors" title="PhonePe">
                             <span className="font-sans font-bold text-[#5f259f] text-xs">PhonePe</span>
                         </div>
                         <div className="h-9 px-3 bg-white border border-gray-200 rounded-lg flex items-center justify-center shrink-0 shadow-sm gap-1 cursor-pointer hover:border-blue-300 transition-colors" title="Paytm">
                             <span className="font-sans font-bold text-[#00b9f1] text-xs">Paytm</span>
                         </div>
                         <div className="h-9 px-3 bg-white border border-gray-200 rounded-lg flex items-center justify-center gap-1 shrink-0 shadow-sm cursor-pointer hover:border-gray-300 transition-colors" title="Cards">
                             <div className="flex relative">
                                <div className="w-3 h-3 rounded-full bg-red-500 opacity-80"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-80 -ml-1.5"></div>
                             </div>
                             <span className="text-[10px] font-bold text-gray-500 ml-1">Card</span>
                         </div>
                         <div className="h-9 px-3 bg-white border border-gray-200 rounded-lg flex items-center justify-center shrink-0 shadow-sm cursor-pointer hover:border-orange-300 transition-colors" title="UPI">
                             <span className="font-sans font-bold text-gray-600 text-xs">UPI</span>
                         </div>
                    </div>
                    
                    <div className="grid grid-cols-1 gap-3">
                        {/* Pay Advance */}
                        {parseFloat(advancePayment) > 0 && !advancePaid && (
                            <button 
                                onClick={() => handleOnlinePayment('advance')}
                                disabled={isPaymentProcessing}
                                className="w-full py-3 bg-indigo-600 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isPaymentProcessing && processingType === 'advance' ? (
                                    <>
                                        <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                                        Pay Advance (₹{advancePayment})
                                    </>
                                )}
                            </button>
                        )}

                        {/* Pay Balance */}
                        {parseFloat(pendingAmount) > 0 && paymentStatus !== 'Paid' && (
                            <button 
                                onClick={() => handleOnlinePayment('final')}
                                disabled={isPaymentProcessing}
                                className="w-full py-3 bg-gray-900 text-white rounded-xl text-xs font-bold shadow-lg shadow-gray-900/20 flex items-center justify-center gap-2 hover:bg-black transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isPaymentProcessing && processingType === 'final' ? (
                                    <>
                                        <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                        Pay Balance (₹{pendingAmount})
                                    </>
                                )}
                            </button>
                        )}
                        
                        {/* No Payment Due State */}
                        {advancePaid && (parseFloat(pendingAmount) <= 0 || paymentStatus === 'Paid') && (
                            <div className="text-center py-2 text-xs text-green-600 font-bold bg-green-50 rounded-lg border border-green-100 flex items-center justify-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                All payments completed via Online.
                            </div>
                        )}
                    </div>

                    {/* Feedback Messages */}
                    {paymentFeedback && (
                        <div className={`mt-3 p-3 rounded-xl text-xs font-medium flex items-center gap-2 animate-fade-in ${
                            paymentFeedback.type === 'success' 
                            ? 'bg-green-50 text-green-700 border border-green-100' 
                            : 'bg-red-50 text-red-700 border border-red-100'
                        }`}>
                            {paymentFeedback.type === 'success' ? (
                                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                            ) : (
                                <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            )}
                            {paymentFeedback.message}
                        </div>
                    )}
                </div>
            )}

             <div className="w-full h-px bg-gray-100 my-4"></div>

             {/* Order Progress */}
             <div className="space-y-4">
                 <div className="flex items-center justify-between">
                    <label className="text-[10px] text-gray-500 font-bold uppercase">Order Status</label>
                 </div>
                 
                 <div className="relative flex justify-between items-center px-2">
                    {/* Progress Bar Background */}
                    <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gray-100 z-0 mx-4"></div>
                    {/* Active Progress Bar */}
                    <div 
                        className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 z-0 mx-4 transition-all duration-500"
                        style={{ width: `${(orderSteps.indexOf(orderStatus) / (orderSteps.length - 1)) * 100}%` }}
                    ></div>

                    {orderSteps.map((step, index) => {
                        const isCompleted = orderSteps.indexOf(orderStatus) >= index;
                        const isCurrent = orderSteps.indexOf(orderStatus) === index;
                        
                        return (
                            <div 
                                key={step} 
                                className="relative z-10 flex flex-col items-center gap-2 cursor-pointer"
                                onClick={() => setOrderStatus(step)}
                            >
                                <div className={`w-3 h-3 rounded-full border-2 transition-all ${
                                    isCompleted 
                                    ? 'bg-blue-600 border-blue-600' 
                                    : 'bg-white border-gray-300'
                                } ${isCurrent ? 'ring-4 ring-blue-100 scale-125' : ''}`}></div>
                                <span className={`text-[10px] font-bold ${
                                    isCurrent ? 'text-blue-600' : isCompleted ? 'text-gray-900' : 'text-gray-400'
                                }`}>{step}</span>
                            </div>
                        );
                    })}
                 </div>

                 {orderStatus !== 'Delivered' && (
                     <button 
                        onClick={() => setOrderStatus('Delivered')}
                        className="w-full mt-4 py-3 bg-gray-900 text-white rounded-xl text-xs font-bold shadow-lg shadow-gray-900/10 hover:bg-black transition-colors"
                     >
                        Mark as Delivered
                     </button>
                 )}
             </div>

        </section>

      </div>

      {/* Footer CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50 flex flex-col gap-3">
          <div className="flex gap-3">
            <button onClick={handlePrint} className="flex-1 bg-gray-50 border border-gray-200 text-gray-700 font-bold py-3 rounded-xl transition-colors hover:bg-gray-100 flex items-center justify-center gap-2 text-xs">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
                Print
            </button>
            <button onClick={() => handleSaveToFolder(false)} className="flex-1 bg-amber-50 border border-amber-200 text-amber-700 font-bold py-3 rounded-xl transition-colors hover:bg-amber-100 flex items-center justify-center gap-2 text-xs">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
                </svg>
                Save to Folder
            </button>
          </div>
          <button 
            onClick={handleSaveOrder}
            disabled={isSavingOrder}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
             {isSavingOrder ? (
                 <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Saving...</span>
                 </>
             ) : (
                 <>
                    <span>Save Order</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                 </>
             )}
          </button>
      </div>
    </div>
  );
};
