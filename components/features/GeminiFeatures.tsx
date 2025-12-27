
import React, { useState } from 'react';
import FeatureCard from './FeatureCard';
import ChatBot from './ChatBot';
import ImageGenerator from './ImageGenerator';
import SearchGrounding from './SearchGrounding';
import LiveConversation from './LiveConversation';
import ImageEditor from './ImageEditor';
import AudioTranscriber from './AudioTranscriber';
import ComplexQuery from './ComplexQuery';
import FabricAdvisor from './FabricAdvisor';
import SheetImporter from './SheetImporter';


const GeminiFeatures: React.FC = () => {
    const [imageForEditing, setImageForEditing] = useState<string | null>(null);

    return (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="md:col-span-2 lg:col-span-1">
                 <FeatureCard
                    title="Chat Bot"
                    description="Have a conversation with Gemini Flash. Ask questions and get responses."
                >
                    <ChatBot />
                </FeatureCard>
            </div>
            <div className="md:col-span-1 lg:col-span-1">
                 <FeatureCard
                    title="Image Generation"
                    description="Generate an image using Imagen 4 from a text prompt."
                >
                    <ImageGenerator onSendToEditor={setImageForEditing} />
                </FeatureCard>
            </div>
             <div className="md:col-span-1 lg:col-span-1">
                 <FeatureCard
                    title="Search Grounding"
                    description="Get up-to-date, factual answers grounded in Google Search."
                >
                    <SearchGrounding />
                </FeatureCard>
            </div>
            <div className="md:col-span-2 lg:col-span-3">
                 <FeatureCard
                    title="Live Audio Conversation"
                    description="Speak directly with Gemini's Native Audio model in real-time."
                >
                    <LiveConversation />
                </FeatureCard>
            </div>
             <div className="md:col-span-1 lg:col-span-1">
                 <FeatureCard
                    title="Image Editor"
                    description="Upload an image and edit it with a text prompt."
                >
                    <ImageEditor imageToEdit={imageForEditing} onImageEdit={setImageForEditing} />
                </FeatureCard>
            </div>
             <div className="md:col-span-1 lg:col-span-1">
                 <FeatureCard
                    title="Audio Transcription"
                    description="Record your voice and get a text transcription."
                >
                    <AudioTranscriber />
                </FeatureCard>
            </div>
            <div className="md:col-span-1 lg:col-span-1">
                 <FeatureCard
                    title="Complex Query"
                    description="Use Thinking Mode with Gemini 2.5 Pro for complex reasoning."
                >
                    <ComplexQuery />
                </FeatureCard>
            </div>
            <div className="md:col-span-1 lg:col-span-1">
                 <FeatureCard
                    title="Fabric Choice"
                    description="Get expert advice on the best fabric for your fashion designs."
                >
                    <FabricAdvisor />
                </FeatureCard>
            </div>
             <div className="md:col-span-1 lg:col-span-1">
                 <FeatureCard
                    title="Sheet Data Extractor"
                    description="Fetch and extract structured orders from Google Sheets or lists."
                >
                    <SheetImporter />
                </FeatureCard>
            </div>
           
        </div>
    )
}

export default GeminiFeatures;
