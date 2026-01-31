import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateExampleSentence = async (word: string, meaning: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Cannot generate example.";
  }

  try {
    const prompt = `
      Create a short, simple example sentence in English using the word "${word}" (meaning: ${meaning}).
      Also provide the Japanese translation of the sentence.
      Format:
      [English Sentence]
      [Japanese Translation]
      Keep it concise and suitable for a vocabulary flashcard.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Could not generate example.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error connecting to AI service.";
  }
};
