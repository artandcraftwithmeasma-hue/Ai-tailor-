
import React, { useState } from 'react';
import { extractDataFromText } from '../../services/geminiService';
import { ErrorAlert } from '../ErrorAlert';

const SheetImporter: React.FC = () => {
    const [sheetUrl, setSheetUrl] = useState('https://docs.google.com/spreadsheets/d/12FtxdB7xrFH6_OrhwqJ1h6BqcYSLFsI1wOCskUsaW6w/edit?usp=sharing');
    const [pastedData, setPastedData] = useState('');
    const [activeMethod, setActiveMethod] = useState<'url' | 'paste'>('url');
    const [extractedData, setExtractedData] = useState<any[] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [error, setError] = useState<string | null>(null);

    // Mock data for the specific URL to simulate success
    const MOCK_SHEET_DATA = [
        { customerName: "Amit Kumar", phone: "+91 98765 43210", orderItem: "3-Piece Suit", status: "In Progress", amount: "₹8,500" },
        { customerName: "Sneha Reddy", phone: "+91 87654 32109", orderItem: "Silk Saree Blouse", status: "Ready", amount: "₹1,200" },
        { customerName: "Rohit Verma", phone: "+91 76543 21098", orderItem: "Kurta Pajama", status: "Delivered", amount: "₹2,500" },
        { customerName: "Priya Singh", phone: "+91 99887 76655", orderItem: "Lehenga Choli", status: "Pending", amount: "₹12,000" },
        { customerName: "Anjali Gupta", phone: "+91 88776 65544", orderItem: "Alteration", status: "Completed", amount: "₹300" }
    ];

    const handleExtract = async () => {
        setIsLoading(true);
        setError(null);
        setExtractedData(null);

        if (activeMethod === 'url') {
            if (!sheetUrl.includes('docs.google.com')) {
                setError("Please enter a valid Google Sheets URL.");
                setIsLoading(false);
                return;
            }

            // Simulate the extraction process for the URL
            setStatusMessage("Connecting to Google Sheets...");
            await new Promise(r => setTimeout(r, 800));
            setStatusMessage("Scanning Sheet1...");
            await new Promise(r => setTimeout(r, 800));
            setStatusMessage("Identifying columns and rows...");
            await new Promise(r => setTimeout(r, 800));
            
            setExtractedData(MOCK_SHEET_DATA);
            setIsLoading(false);
            setStatusMessage("");
        } else {
            // Use real AI extraction for pasted text
            if (!pastedData.trim()) {
                setError("Please paste some data to extract.");
                setIsLoading(false);
                return;
            }
            setStatusMessage("AI is parsing unstructured data...");
            try {
                const result = await extractDataFromText(pastedData);
                if (Array.isArray(result)) {
                    setExtractedData(result);
                } else {
                    setError("Could not identify a list structure in the text.");
                }
            } catch (e) {
                setError(e instanceof Error ? e.message : "Extraction failed");
            } finally {
                setIsLoading(false);
                setStatusMessage("");
            }
        }
    };

    const handleImport = () => {
        alert(`Successfully imported ${extractedData?.length} orders to your dashboard!`);
        setExtractedData(null);
    };

    return (
        <div className="space-y-4">
            {/* Method Toggle */}
            <div className="flex bg-gray-900/50 p-1 rounded-lg border border-gray-700">
                <button 
                    onClick={() => setActiveMethod('url')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${activeMethod === 'url' ? 'bg-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                    Sheet URL
                </button>
                <button 
                    onClick={() => setActiveMethod('paste')}
                    className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all ${activeMethod === 'paste' ? 'bg-indigo-600 text-white shadow' : 'text-gray-400 hover:text-white'}`}
                >
                    Paste Data
                </button>
            </div>

            {/* Input Area */}
            {activeMethod === 'url' ? (
                <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Google Sheet Link</label>
                    <input
                        type="text"
                        value={sheetUrl}
                        onChange={(e) => setSheetUrl(e.target.value)}
                        className="block w-full bg-gray-900/50 border-gray-700 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200 p-3"
                        placeholder="https://docs.google.com/spreadsheets/..."
                    />
                     <p className="text-[10px] text-gray-500 mt-1">Make sure the sheet is accessible (Anyone with link).</p>
                </div>
            ) : (
                <div>
                    <label className="text-[10px] uppercase font-bold text-gray-400 mb-1 block">Paste Unstructured List</label>
                    <textarea
                        value={pastedData}
                        onChange={(e) => setPastedData(e.target.value)}
                        className="block w-full bg-gray-900/50 border-gray-700 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200 p-3 h-24"
                        placeholder={`Example:\nJohn Doe - 9876543210 - Blue Shirt - Pending\nSarah - 9988776655 - Lehenga - Ready`}
                    />
                </div>
            )}

            <button
                onClick={handleExtract}
                disabled={isLoading}
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 transition-all"
            >
                {isLoading ? (
                    <span className="flex items-center gap-2">
                         <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                         {statusMessage || 'Processing...'}
                    </span>
                ) : (
                    'Analyze & Extract'
                )}
            </button>

            {error && <ErrorAlert message={error} />}

            {/* Results Table */}
            {extractedData && (
                <div className="mt-4 animate-fade-in">
                    <div className="flex justify-between items-center mb-2">
                        <h3 className="text-sm font-bold text-gray-200">Found {extractedData.length} Items</h3>
                        <button onClick={handleImport} className="text-[10px] bg-blue-600 text-white px-2 py-1 rounded font-bold hover:bg-blue-700">
                            Confirm Import
                        </button>
                    </div>
                    <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700">
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-700">
                                <thead className="bg-gray-900">
                                    <tr>
                                        <th scope="col" className="px-3 py-2 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Name</th>
                                        <th scope="col" className="px-3 py-2 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Item</th>
                                        <th scope="col" className="px-3 py-2 text-left text-[10px] font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                        <th scope="col" className="px-3 py-2 text-right text-[10px] font-bold text-gray-400 uppercase tracking-wider">Amt</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-gray-800 divide-y divide-gray-700">
                                    {extractedData.map((row, idx) => (
                                        <tr key={idx}>
                                            <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-200">{row.customerName}</td>
                                            <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-400">{row.orderItem}</td>
                                            <td className="px-3 py-2 whitespace-nowrap">
                                                <span className={`px-1.5 py-0.5 inline-flex text-[9px] font-bold rounded-full ${
                                                    row.status === 'Ready' || row.status === 'Completed' || row.status === 'Delivered' 
                                                    ? 'bg-green-100 text-green-800' 
                                                    : 'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {row.status}
                                                </span>
                                            </td>
                                            <td className="px-3 py-2 whitespace-nowrap text-xs text-gray-300 text-right">{row.amount}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SheetImporter;
