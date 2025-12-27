
import React, { useState, useRef, useEffect } from 'react';
import { editImage } from '../../services/geminiService';

interface ImageEditorProps {
    imageToEdit: string | null;
    onImageEdit: (imageUrl: string | null) => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ imageToEdit, onImageEdit }) => {
    const [prompt, setPrompt] = useState('Add a cool retro sunglasses on the cat');
    const [originalImage, setOriginalImage] = useState<string | null>(null);
    const [editedImage, setEditedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (imageToEdit) {
            setOriginalImage(imageToEdit);
            setEditedImage(null); // Clear previous edit when new image is received
            setError(null);
        }
    }, [imageToEdit]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            onImageEdit(null); // Signal that we are now using a manually uploaded image
            const reader = new FileReader();
            reader.onloadend = () => {
                setOriginalImage(reader.result as string);
                setEditedImage(null);
                setError(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleEdit = async () => {
        if (!prompt.trim() || !originalImage) return;
        setIsLoading(true);
        setError(null);
        setEditedImage(null);

        try {
            const result = await editImage(originalImage, prompt);
            setEditedImage(result);
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-4">
             <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
             />
             <button onClick={() => fileInputRef.current?.click()} className="w-full text-sm text-center py-2 bg-gray-700 hover:bg-gray-600 rounded-md">
                {originalImage ? 'Change Image' : 'Upload Image'}
             </button>
            <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="block w-full bg-gray-900/50 border-gray-700 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm text-gray-200 p-3"
                placeholder="Describe your edit..."
            />
            <button
                onClick={handleEdit}
                disabled={isLoading || !originalImage}
                className="w-full inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-gray-900 disabled:bg-indigo-400 disabled:cursor-not-allowed"
            >
                {isLoading ? 'Editing...' : 'Apply Edit'}
            </button>

            {error && <p className="text-sm text-red-400">Error: {error}</p>}

            <div className="grid grid-cols-2 gap-4 mt-4 text-center">
                <div className="w-full aspect-square bg-gray-900/50 rounded-md flex items-center justify-center overflow-hidden">
                   {originalImage ? <img src={originalImage} className="max-w-full max-h-full object-contain rounded-md" alt="Original"/> : <p className="text-xs text-gray-500">Original</p>}
                </div>
                 <div className="w-full aspect-square bg-gray-900/50 rounded-md flex items-center justify-center overflow-hidden">
                    {isLoading && <div className="w-8 h-8 border-2 border-t-indigo-500 border-gray-600 rounded-full animate-spin"></div>}
                    {editedImage && !isLoading && <img src={editedImage} className="max-w-full max-h-full object-contain rounded-md" alt="Edited" />}
                    {!editedImage && !isLoading && <p className="text-xs text-gray-500">Edited</p>}
                </div>
            </div>
        </div>
    );
};

export default ImageEditor;