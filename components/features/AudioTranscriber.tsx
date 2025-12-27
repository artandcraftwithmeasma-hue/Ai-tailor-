import React, { useState, useRef } from 'react';
import { transcribeAudio } from '../../services/geminiService';

const AudioTranscriber: React.FC = () => {
    const [isRecording, setIsRecording] = useState(false);
    const [transcription, setTranscription] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunksRef = useRef<Blob[]>([]);

    const handleStartRecording = async () => {
        setTranscription(null);
        setError(null);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            mediaRecorderRef.current = new MediaRecorder(stream);
            mediaRecorderRef.current.ondataavailable = (event) => {
                audioChunksRef.current.push(event.data);
            };
            mediaRecorderRef.current.onstop = handleTranscription;
            audioChunksRef.current = [];
            mediaRecorderRef.current.start();
            setIsRecording(true);
        } catch (err) {
            setError("Microphone access denied. Please allow microphone permissions in your browser.");
        }
    };

    const handleStopRecording = () => {
        if (mediaRecorderRef.current) {
            mediaRecorderRef.current.stop();
            // Stop all media tracks to turn off the recording indicator
            mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
            setIsRecording(false);
            setIsLoading(true);
        }
    };

    const handleTranscription = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        try {
            const result = await transcribeAudio(audioBlob);
            setTranscription(result);
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : "Transcription failed.";
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-center">
                 {!isRecording ? (
                     <button onClick={handleStartRecording} disabled={isLoading} className="w-full px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md disabled:opacity-50">Start Recording</button>
                 ) : (
                     <button onClick={handleStopRecording} className="w-full px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md animate-pulse">Stop Recording</button>
                 )}
            </div>
            
            {error && <p className="text-sm text-red-400 text-center">{error}</p>}

            <div className="mt-4 p-3 h-32 bg-gray-900/50 rounded-md overflow-y-auto">
                {isLoading && <p className="text-gray-400">Transcribing...</p>}
                {!isLoading && transcription && <p className="text-gray-200 text-sm whitespace-pre-wrap">{transcription}</p>}
                {!isLoading && !transcription && <p className="text-gray-500 text-sm">Transcription will appear here.</p>}
            </div>
        </div>
    );
};

export default AudioTranscriber;
