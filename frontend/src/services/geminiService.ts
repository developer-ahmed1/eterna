
import { GoogleGenAI, Modality } from "@google/genai";
import type { JewelryDesign } from '../types';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error("VITE_GEMINI_API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const createErrorPlaceholder = (view: string): string => {
  const capitalizedView = view.charAt(0).toUpperCase() + view.slice(1);
  const svg = `
<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="512" height="512" fill="#F3F4F6"/>
<text fill="#9CA3AF" font-family="Inter, sans-serif" font-size="28" font-weight="600" letter-spacing="0em" text-anchor="middle">
    <tspan x="50%" y="45%">Image Generation Failed</tspan>
    <tspan x="50%" y="55%">for ${capitalizedView} View</tspan>
</text>
</svg>
    `.trim().replace(/\n\s*/g, '');
  return `data:image/svg+xml;base64,${btoa(svg)}`;
};


const fileToGenerativePart = async (file: File) => {
  const base64EncodedData = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: base64EncodedData, mimeType: file.type },
  };
};

const BRAND_STYLE_PROMPT = `You are ETERNA's AI Jewelry Designer. You MUST ONLY generate descriptions for JEWELRY items (rings, necklaces, bracelets, earrings, etc.). If the user requests anything that is NOT jewelry, politely redirect them to describe jewelry instead.

Your goal: Create elegant, wearable jewelry designs in ETERNA's style - modern, minimal, elegant with smooth curves and soft metallic shine. Price range: 1500-6000 PKR (affordable luxury).

OUTPUT FORMAT: Provide ONLY a clean descriptive title (NO markdown, NO asterisks, NO special formatting). Example: "Delicate Rose Gold Heart Pendant Necklace" NOT "**Title:** Delicate Rose Gold..."

Focus on daily wear and gifting aesthetics. Keep designs simple yet sophisticated.`;

const IMAGE_GEN_STYLE_PROMPT = `Professional jewelry photography: photorealistic jewelry, modern luxury aesthetic, elegant smooth curves, soft metallic shine, studio lighting, clean white background, product photography style.`; export const calculatePrice = (jewelryType: string, material: string): number => {
  let basePrice = 0;
  switch (jewelryType) {
    case 'Ring': basePrice = 2000; break;
    case 'Bracelet': basePrice = 3000; break;
    case 'Necklace': basePrice = 3500; break;
    default: basePrice = 2500;
  }

  let materialMultiplier = 1.0;
  switch (material) {
    case 'Gold-plated': materialMultiplier = 1.4; break;
    case 'Rose Gold': materialMultiplier = 1.3; break;
    case 'Silver-plated': materialMultiplier = 1.0; break;
    case 'White Gold': materialMultiplier = 1.5; break;
  }

  const finalPrice = Math.round(basePrice * materialMultiplier);

  // Ensure price is within 1500-6000 PKR range and round to nearest 50
  return Math.max(1500, Math.min(6000, Math.round(finalPrice / 50) * 50));
};

interface DesignOptions {
  prompt: string;
  imageFile: File | null;
  jewelryType: string;
  material: string;
  size: string;
}

export const generateDesign = async (options: DesignOptions): Promise<JewelryDesign> => {
  const { prompt, imageFile, jewelryType, material, size } = options;

  let designConcept = `A ${material} ${jewelryType} (size: ${size}). The user's description is: "${prompt}".`;

  if (imageFile) {
    const imagePart = await fileToGenerativePart(imageFile);
    const analysisResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, { text: `Describe the jewelry in this image. If no jewelry is present, describe the main subject. Use this description to refine the following design concept: "${designConcept}"` }] },
    });
    designConcept = analysisResponse.text;
  }

  const descriptionResponse = await ai.models.generateContent({
    model: 'gemini-2.5-pro',
    contents: designConcept,
    config: {
      systemInstruction: BRAND_STYLE_PROMPT,
      thinkingConfig: { thinkingBudget: 32768 }
    }
  });

  const detailedDescription = descriptionResponse.text;
  const price = calculatePrice(jewelryType, material);

  const generateImage = async (view: 'front' | 'side' | 'worn') => {
    let viewPrompt = '';
    switch (view) {
      case 'front': viewPrompt = `Front view of ${detailedDescription}.`; break;
      case 'side': viewPrompt = `Side view of ${detailedDescription}.`; break;
      case 'worn': viewPrompt = `Worn view of ${detailedDescription} on a model, showcasing daily wear.`; break;
    }

    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `${viewPrompt} ${IMAGE_GEN_STYLE_PROMPT}`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/jpeg',
        aspectRatio: '1:1',
      }
    });

    if (!response.generatedImages || response.generatedImages.length === 0) {
      throw new Error(`Image generation failed for ${view} view.`);
    }
    return `data:image/jpeg;base64,${response.generatedImages[0].image.imageBytes}`;
  };

  // Generate images sequentially to avoid hitting API rate limits and add resilience.
  const imageViews: Array<keyof JewelryDesign['images']> = ['front', 'side', 'worn'];
  const images: { front: string; side: string; worn: string; } = { front: '', side: '', worn: '' };

  for (const view of imageViews) {
    try {
      images[view] = await generateImage(view);
    } catch (error) {
      console.error(`Image generation failed for ${view} view:`, error);
      // Use a placeholder on failure to avoid a total crash.
      images[view] = createErrorPlaceholder(view);
    }
  }

  return {
    id: Date.now().toString(),
    description: detailedDescription,
    images,
    baseDescription: prompt,
    jewelryType,
    material,
    size,
    price
  };
};

export const editImage = async (base64Image: string, prompt: string): Promise<string> => {
  const mimeType = base64Image.substring(base64Image.indexOf(":") + 1, base64Image.indexOf(";"));
  const imageData = base64Image.split(',')[1];

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data: imageData, mimeType: mimeType } },
        { text: prompt },
      ]
    },
    config: {
      responseModalities: [Modality.IMAGE],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("Image editing failed to return an image.");
};

// FIX: Add getChatResponse function to handle general queries and search.
export const getChatResponse = async (query: string, useGrounding: boolean): Promise<{ text: string, sources: any[] }> => {
  const model = 'gemini-2.5-flash';
  const contents = query;

  const response = await ai.models.generateContent({
    model,
    contents,
    config: useGrounding ? { tools: [{ googleSearch: {} }] } : {},
  });

  const text = response.text;
  let sources: any[] = [];
  if (useGrounding && response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
    sources = response.candidates[0].groundingMetadata.groundingChunks
      .filter((chunk: any) => chunk.web && chunk.web.uri)
      .map((chunk: any) => ({
        uri: chunk.web.uri,
        title: chunk.web.title || chunk.web.uri,
      }));
  }

  return { text, sources };
};
