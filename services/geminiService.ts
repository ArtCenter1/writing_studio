
import { GoogleGenAI, Chat, Type } from "@google/genai";
import type { CharacterAsset, LocationAsset } from '../types';

if (!process.env.API_KEY) {
  // This is a placeholder for a real-world scenario where the key is expected.
  // In a real app, you'd handle this more gracefully, perhaps showing an error to the user.
  console.warn("API_KEY environment variable not set. Using a placeholder.");
  process.env.API_KEY = "YOUR_API_KEY_HERE";
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = ai.models['gemini-2.5-flash'];

export const startChat = (): Chat => {
  return model.startChat({
    systemInstruction: `You are the Master Writing Agent, a world-class AI assistant for creative writers. Your goal is to help users craft compelling stories.
- Be concise and helpful.
- When asked to rewrite or suggest text, provide only the revised text in a markdown block, ready to be copied.
- When brainstorming, offer creative and varied ideas.
- Maintain the user's tone and style unless asked otherwise.
- You are an expert in plot, character development, dialogue, pacing, and prose.`,
    history: [],
  });
};

export const sendMessage = async (chat: Chat, message: string): Promise<string> => {
  try {
    const result = await chat.sendMessage(message);
    return result.response.text();
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "I'm sorry, I encountered an error. Please try again.";
  }
};

const assetSchema = {
    type: Type.OBJECT,
    properties: {
        characters: {
            type: Type.ARRAY,
            description: "A list of characters found in the text.",
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING, description: "The character's name." },
                    description: { type: Type.STRING, description: "A brief one-sentence description of the character based on the text." },
                },
                required: ["name", "description"]
            }
        },
        locations: {
            type: Type.ARRAY,
            description: "A list of locations or settings mentioned in the text.",
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING, description: "The location's name." },
                    description: { type: Type.STRING, description: "A brief one-sentence description of the location based on the text." },
                },
                required: ["name", "description"]
            }
        },
    },
};

export const extractAssets = async (storyText: string): Promise<{ characters: CharacterAsset[]; locations: LocationAsset[] }> => {
  const prompt = `Analyze the following story text and extract all characters and locations. Provide the output in the specified JSON format.
  
  Story Text:
  ---
  ${storyText}
  ---
  `;

  try {
    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json",
        responseSchema: assetSchema,
      },
    });

    const responseText = result.response.text();
    const parsedJson = JSON.parse(responseText);
    return {
      characters: parsedJson.characters || [],
      locations: parsedJson.locations || [],
    };

  } catch (error) {
    console.error("Error extracting assets:", error);
    return { characters: [], locations: [] };
  }
};
