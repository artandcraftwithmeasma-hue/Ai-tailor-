import React, { useState, useRef, useEffect } from 'react';
import { startLiveSession } from '../../services/geminiService';
import { type LiveSession } from '../../services/geminiService';

const LiveConversation: React.FC = () => {
    const [isConnecting, setIsConnecting] = useState(false);
    const [isActive, setIsActive] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [transcript, setTranscript] = useState<{ speaker: 'user' | 'model', text: string }[]>([]);
    
    const sessionRef = useRef<LiveSession | null>(null);
    const transcriptContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (transcriptContainerRef.current) {
            transcriptContainerRef.current.scrollTop = transcriptContainerRef.current.scrollHeight;
        }
    }, [transcript]);

    const handleStart = async () => {
        setIsConnecting(true);
        setError(null);
        setTranscript([]);

        try {
            sessionRef.current = await startLiveSession({
                onOpen: () => {
                    setIsConnecting(false);
                    setIsActive(true);
                },
                onClose: () => {
                    setIsActive(false);
                    setIsConnecting(false);
                },
                onError: (err) => {
                    setError(err);
                    setIsActive(false);
                    setIsConnecting(false);
                },
                onUpdate: (update) => {
                    setTranscript(prev => {
                        const newTranscript = [...prev];
                        if(update.speaker === 'user') {
                            const last = newTranscript[newTranscript.length - 1];
                            if(last && last.speaker === 'user') {
                                last.text = update.text;
                            } else {
                                newTranscript.push({ speaker: 'user', text: update.text });
                            }
                        } else { // model
                             const last = newTranscript[newTranscript.length - 1];
                            if(last && last.speaker === 'model') {
                                last.text = update.text;
                            } else {
                                newTranscript.push({ speaker: 'model', text: update.text });
                            }
                        }
                        return newTranscript;
                    });
                },
            });
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : "Failed to start session.";
            setError(errorMessage);
            setIsConnecting(false);
        }
    };

    const handleStop = () => {
        sessionRef.current?.close();
        sessionRef.current = null;
        setIsActive(false);
    };

    const getStatus = () => {
        if (isConnecting) return { text: "Connecting...", color: "text-yellow-400" };
        if (isActive) return { text: "Live", color: "text-green-400" };
        return { text: "Inactive", color: "text-gray-400" };
    }

    const status = getStatus();

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <span className={`relative flex h-3 w-3`}>
                        {isActive && <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>}
                        <span className={`relative inline-flex rounded-full h-3 w-3 ${isActive ? 'bg-green-500' : isConnecting ? 'bg-yellow-500' : 'bg-gray-500'}`}></span>
                    </span>
                    <p className={`text-sm font-medium ${status.color}`}>{status.text}</p>
                </div>
                {!isActive && !isConnecting ? (
                    <button onClick={handleStart} className="px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md disabled:opacity-50">Start</button>
                ) : (
                    <button onClick={handleStop} className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md">Stop</button>
                )}
            </div>

            <div ref={transcriptContainerRef} className="h-48 overflow-y-auto p-3 bg-gray-900/50 rounded-md space-y-3 text-sm">
                {transcript.length === 0 && <p className="text-gray-500 text-center">Transcript will appear here...</p>}
                {transcript.map((entry, index) => (
                    <div key={index} className={entry.speaker === 'user' ? 'text-right' : 'text-left'}>
                        <span className={`inline-block px-3 py-1.5 rounded-lg ${entry.speaker === 'user' ? 'bg-indigo-600 text-white' : 'bg-gray-700 text-gray-200'}`}>
                            {entry.text}
                        </span>
                    </div>
                ))}
            </div>

            {error && <p className="text-sm text-red-400">Error: {error}</p>}
        </div>
    );
};

export default LiveConversation;
