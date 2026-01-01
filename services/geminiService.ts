
import { GoogleGenAI } from "@google/genai";

// Always use the named parameter `apiKey` and obtain it directly from `process.env.API_KEY`.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getCreativeAdvice = async (userInquiry: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the Lead Creative Consultant at Aura Productions. A potential client says: "${userInquiry}". 
      Respond with a highly professional, cinematic, and bold creative direction or technical recommendation for their project. 
      Keep the response concise (max 100 words) and industrial-sleek in tone.`,
      config: {
        thinkingConfig: { thinkingBudget: 0 },
        temperature: 0.8,
      },
    });
    // Use .text property to access the generated text from the response.
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The stars are currently misaligned. Please try again later for creative enlightenment.";
  }
};
