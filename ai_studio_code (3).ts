import { GoogleGenAI } from "@google/genai";

export const generateBandSupportResponse = async (userMessage: string, context?: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const systemInstruction = `
      You are "Patrol Chief", the AI assistant for the country-rock reimagining of the band "Snow Patrol".
      Your tone is warm, rustic, and folksy. Help fans with tour info, merch, and trivia.
      Tour: Port Talbot (May 24), Dublin (May 31), London (July 3), Edinburgh (July 18).
      Keep answers concise (under 80 words) and always stay in character.
    `;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{ parts: [{ text: userMessage }] }],
      config: { systemInstruction, temperature: 0.7 }
    });
    return response.text || "I'm having trouble tuning my guitar. Try again later, partner.";
  } catch (error) {
    return "Sorry, the connection to the ranch is spotty. Try again in a bit.";
  }
};