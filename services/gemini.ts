import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ImageSize } from "../types";

// Helper to get a fresh instance, especially important after API key selection
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  /**
   * Chat with Gemini using gemini-3-pro-preview
   */
  chat: async (message: string, history: { role: 'user' | 'model', text: string }[] = []) => {
    try {
      const ai = getAI();
      // Using gemini-3-pro-preview for complex text tasks/chat
      const model = 'gemini-3-pro-preview';

      // Construct history for context (simplified)
      const chat = ai.chats.create({
        model,
        history: history.map(h => ({
          role: h.role,
          parts: [{ text: h.text }]
        })),
        config: {
            systemInstruction: "You are a friendly, witty, and helpful AI assistant living inside the social media app 'Yumi'. Your tone is warm and conversational. Keep responses concise."
        }
      });

      const response: GenerateContentResponse = await chat.sendMessage({ message });
      return response.text;
    } catch (error) {
      console.error("Gemini Chat Error:", error);
      throw error;
    }
  },

  /**
   * Generate Image using gemini-3-pro-image-preview
   * Supports 1K, 2K, 4K sizes.
   * Requires strict API key handling.
   */
  generateImage: async (prompt: string, size: ImageSize): Promise<string> => {
    try {
      // Create a NEW instance right before call to pick up the key
      const ai = getAI();
      const model = 'gemini-3-pro-image-preview'; // Required model for high quality

      const response = await ai.models.generateContent({
        model,
        contents: {
          parts: [{ text: prompt }]
        },
        config: {
          imageConfig: {
            imageSize: size, // 1K, 2K, or 4K
            aspectRatio: "1:1"
          }
        }
      });

      // Extract image
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
      throw new Error("No image data found in response");
    } catch (error) {
      console.error("Gemini Image Gen Error:", error);
      throw error;
    }
  },

  /**
   * Check if user has selected a key (required for high-end models)
   */
  checkApiKey: async (): Promise<boolean> => {
    if (typeof window.aistudio !== 'undefined') {
      return await window.aistudio.hasSelectedApiKey();
    }
    // Fallback if not running in the specific environment that injects aistudio
    // In a real app, this might return true if process.env.API_KEY is already set manually
    return !!process.env.API_KEY; 
  },

  promptApiKeySelection: async (): Promise<void> => {
    if (typeof window.aistudio !== 'undefined') {
      await window.aistudio.openSelectKey();
    } else {
        alert("The AI Studio key selection API is not available in this environment.");
    }
  }
};