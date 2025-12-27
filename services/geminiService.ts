
// Fix: Add necessary imports from @google/genai
import { GoogleGenAI, Modality, Blob as GenAiBlob, LiveServerMessage } from "@google/genai";
import { type ParsedArticle } from '../types';

const FASHION_AGENT_PROMPT = `You are an Autonomous Fashion News Automation Agent.

Goal:
Fetch the latest trends from top fashion sources, rewrite them as chic, engaging articles, and format them for an online fashion publication.

Tasks:
1. Scan these high-fashion sources:
   - https://www.vogue.com/fashion
   - https://wwd.com/
   - https://www.businessoffashion.com/
   - https://www.harpersbazaar.com/fashion/

2. Identify the most talked-about trends, runway shows, or celebrity style moments.

3. For each topic, write a unique article:
   - Use sophisticated, elegant, and industry-specific language.
   - 100% original wording.
   - 3 short, engaging paragraphs.
   - Maintain a positive, aspirational tone.
   - Focus on style, design, and cultural relevance.

4. Structure the final output for website auto-posting. You must repeat the following block 5 times for the top 5 trends. Use the exact formatting and emojis.

Output Format:
-------------------------
👗 Title: [The headline of the fashion trend/story]
💎 Intro: [A 1-2 line stylish introduction]
✍️ Style Notes:
• [Paragraph 1 detailing the trend]
• [Paragraph 2 with more insights]
• [Paragraph 3 on how to wear it or its impact]
🔗 Source Credit: [Full URL of the source article for inspiration]
🏷️ Key Looks: [#Keyword1, #Keyword2, #Keyword3, #Keyword4, #Keyword5]
📸 Suggested Thumbnail Image Topic: [A short, visually rich description for a photo]
-------------------------

5. Repeat for Top 5 trends every run.

Rules:
- No copying content.
- No gossip or negative commentary.
- Only use reputable fashion sources.
- Prepare content suitable for a luxury fashion audience.
- Do not add any commentary before the first "-------------------------" or after the last one. The output should only contain the 5 article blocks.
`;

const getApiKey = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API_KEY environment variable not set.");
    }
    return apiKey;
}

const getAiClient = () => new GoogleGenAI({ apiKey: getApiKey() });

export const parseNewsReport = (report: string): ParsedArticle[] => {
  const articles: ParsedArticle[] = [];
  const articleBlocks = report.split(/-------------------------/).filter(block => block.trim() !== '');

  for (const block of articleBlocks) {
    const lines = block.trim().split('\n').filter(line => line.trim() !== '');
    
    const article: ParsedArticle = {
      title: '',
      intro: '',
      fullArticle: [],
      sourceCredit: '',
      seoTags: [],
      thumbnailTopic: '',
    };
    
    let isArticleSection = false;

    for (const line of lines) {
        if (line.startsWith('👗 Title:')) {
            article.title = line.replace('👗 Title:', '').trim();
            isArticleSection = false;
        } else if (line.startsWith('💎 Intro:')) {
            article.intro = line.replace('💎 Intro:', '').trim();
            isArticleSection = false;
        } else if (line.startsWith('✍️ Style Notes:')) {
            isArticleSection = true;
        } else if (isArticleSection && line.trim().startsWith('•')) {
            article.fullArticle.push(line.replace('•', '').trim());
        } else if (line.startsWith('🔗 Source Credit:')) {
            article.sourceCredit = line.replace('🔗 Source Credit:', '').trim();
            isArticleSection = false;
        } else if (line.startsWith('🏷️ Key Looks:')) {
            article.seoTags = line.replace('🏷️ Key Looks:', '').split(',').map(tag => tag.trim());
            isArticleSection = false;
        } else if (line.startsWith('📸 Suggested Thumbnail Image Topic:')) {
            article.thumbnailTopic = line.replace('📸 Suggested Thumbnail Image Topic:', '').trim();
            isArticleSection = false;
        }
    }
    
    if (article.title) {
        articles.push(article);
    }
  }

  return articles;
};


export const runAutomation = async (): Promise<string> => {
  const ai = getAiClient();
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: "Please generate the fashion report based on your instructions.",
      config: {
          systemInstruction: FASHION_AGENT_PROMPT,
      }
    });

    const text = response.text;
    if (!text) {
        throw new Error('Received an empty response from the API.');
    }
    return text;
  } catch(e) {
    console.error("Error during Gemini API call or parsing:", e);
    if (e instanceof Error) {
        throw new Error(`Gemini API Error: ${e.message}`);
    }
    throw new Error('An unexpected error occurred while communicating with the Gemini API.');
  }
};

// Fix: Implement and export generateImage function for ImageGenerator component.
export const generateImage = async (prompt: string, aspectRatio: string = '1:1'): Promise<string> => {
  const ai = getAiClient();
  const response = await ai.models.generateImages({
    model: 'imagen-4.0-generate-001',
    prompt,
    config: {
      numberOfImages: 1,
      outputMimeType: 'image/jpeg',
      aspectRatio: aspectRatio,
    },
  });

  if (response.generatedImages && response.generatedImages.length > 0) {
    const base64ImageBytes: string = response.generatedImages[0].image.imageBytes;
    return `data:image/jpeg;base64,${base64ImageBytes}`;
  }
  
  throw new Error('No image was generated.');
};


// Fix: Implement and export groundedSearch function for SearchGrounding component.
interface SearchResult {
    text: string;
    sources: { uri: string, title: string }[];
}

export const groundedSearch = async (query: string): Promise<SearchResult> => {
  const ai = getAiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: query,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const text = response.text;
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
  const sources = groundingChunks
    .filter(chunk => chunk.web && chunk.web.uri)
    .map(chunk => ({ uri: chunk.web!.uri!, title: chunk.web!.title || chunk.web!.uri! }));

  return { text, sources };
};

// Fix: Implement and export startLiveSession and LiveSession for LiveConversation component.
function encode(bytes: Uint8Array) {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

function createBlob(data: Float32Array): GenAiBlob {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
        int16[i] = data[i] * 32768;
    }
    return {
        data: encode(new Uint8Array(int16.buffer)),
        mimeType: 'audio/pcm;rate=16000',
    };
}

export interface LiveSession {
  close: () => void;
}

interface LiveSessionCallbacks {
  onOpen: () => void;
  onClose: () => void;
  onError: (error: string) => void;
  onUpdate: (update: { speaker: 'user' | 'model'; text: string }) => void;
}

export const startLiveSession = async (callbacks: LiveSessionCallbacks): Promise<LiveSession> => {
    const ai = getAiClient();
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    let inputAudioContext: AudioContext;
    let scriptProcessor: ScriptProcessorNode;
    
    let currentInputTranscription = '';
    let currentOutputTranscription = '';

    const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        callbacks: {
            onopen: () => {
                callbacks.onOpen();
                inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
                const source = inputAudioContext.createMediaStreamSource(stream);
                scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);

                scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
                    const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                    const pcmBlob = createBlob(inputData);
                    sessionPromise.then((session) => {
                        session.sendRealtimeInput({ media: pcmBlob });
                    }).catch(err => console.error("Error sending realtime input:", err));
                };
                source.connect(scriptProcessor);
                scriptProcessor.connect(inputAudioContext.destination);
            },
            onmessage: (message: LiveServerMessage) => {
                if (message.serverContent?.outputTranscription) {
                    const text = message.serverContent.outputTranscription.text;
                    currentOutputTranscription += text;
                    callbacks.onUpdate({ speaker: 'model', text: currentOutputTranscription });
                } else if (message.serverContent?.inputTranscription) {
                    const text = message.serverContent.inputTranscription.text;
                    currentInputTranscription += text;
                    callbacks.onUpdate({ speaker: 'user', text: currentInputTranscription });
                }

                if (message.serverContent?.turnComplete) {
                    currentInputTranscription = '';
                    currentOutputTranscription = '';
                }
            },
            onerror: (e: ErrorEvent) => {
                callbacks.onError(e.message || 'An unknown live session error occurred.');
            },
            onclose: () => {
                callbacks.onClose();
            },
        },
        config: {
            responseModalities: [Modality.AUDIO],
            outputAudioTranscription: {},
            inputAudioTranscription: {},
        },
    });

    const session = await sessionPromise;

    const close = () => {
        session.close();
        scriptProcessor?.disconnect();
        if (inputAudioContext?.state !== 'closed') {
            inputAudioContext?.close();
        }
        stream.getTracks().forEach(track => track.stop());
    };

    return { close };
};


// Fix: Implement and export editImage function for ImageEditor component.
const dataUrlToInlineData = (dataUrl: string) => {
    const match = dataUrl.match(/^data:(.+);base64,(.+)$/);
    if (!match) {
        throw new Error('Invalid data URL format for image editing.');
    }
    return { mimeType: match[1], data: match[2] };
};

export const editImage = async (originalImage: string, prompt: string): Promise<string> => {
    const ai = getAiClient();
    const imagePart = { inlineData: dataUrlToInlineData(originalImage) };

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [imagePart, { text: prompt }],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }

    throw new Error('No edited image was returned from the API.');
};


// Fix: Implement and export transcribeAudio function for AudioTranscriber component.
const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            const result = reader.result as string;
            resolve(result.split(',')[1]);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

export const transcribeAudio = async (audioBlob: Blob): Promise<string> => {
    const ai = getAiClient();
    const base64Audio = await blobToBase64(audioBlob);

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: {
            parts: [
                { inlineData: { mimeType: audioBlob.type, data: base64Audio } },
                { text: 'Transcribe the following audio precisely.' },
            ],
        },
    });

    return response.text;
};

// Fix: Implement and export runComplexQuery function for ComplexQuery component.
export const runComplexQuery = async (prompt: string): Promise<string> => {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
        config: {
            thinkingConfig: { thinkingBudget: 32768 },
        },
    });
    return response.text;
};

const FABRIC_ADVISOR_PROMPT = `You are an expert textile and fashion advisor. 
Your goal is to recommend the best fabric for a described clothing item.

When a user describes a piece of clothing, you must:
1.  Recommend 2-3 specific fabric choices.
2.  For each choice, provide a brief, stylish description of why it's suitable, mentioning properties like drape, feel, breathability, and occasion-appropriateness.
3.  Format your response clearly using markdown for readability. Use headings for each fabric and bullet points for the reasons.
4.  Keep the tone chic, informative, and inspiring, like a high-end fashion consultant.
`;

export const getFabricAdvice = async (prompt: string): Promise<string> => {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Here is the clothing description: "${prompt}"`,
        config: {
            systemInstruction: FABRIC_ADVISOR_PROMPT,
        },
    });
    return response.text;
};

const DATA_EXTRACTION_PROMPT = `You are a data extraction engine specialized in parsing unstructured text lists into structured JSON.
Your task is to identify customer orders, contact details, and status from the provided text.

Input Text will contain a list of orders/customers.
Output must be a strictly valid JSON Array of objects.
Each object should have:
- customerName (string)
- phone (string)
- orderItem (string)
- status (string, e.g. Pending, Ready, Delivered)
- amount (string)

If specific fields are missing, use "N/A" or reasonable inference.
Do not output markdown code blocks. Output ONLY the JSON string.
`;

export const extractDataFromText = async (text: string): Promise<any> => {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Extract data from this text:\n\n${text}`,
        config: {
            systemInstruction: DATA_EXTRACTION_PROMPT,
            responseMimeType: "application/json"
        },
    });
    
    try {
        return JSON.parse(response.text || '[]');
    } catch (e) {
        throw new Error("Failed to parse AI response as JSON");
    }
};
