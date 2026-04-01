
import { GoogleGenAI, Type } from "@google/genai";
import { CartItem } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateGardenAdvice(cartItems: CartItem[]) {
  const itemsList = cartItems.map(item => `${item.name} (${item.quantity})`).join(', ');
  
  const prompt = `I just bought the following seeds from Yo Seeds: ${itemsList}. 
  Please provide a professional, concise gardening guide for these specific items.
  Include:
  1. A 'Planting Strategy' (which ones should go together).
  2. 'Sunlight & Water' requirements.
  3. One 'Pro Tip' for a bountiful harvest.
  Keep it encouraging and elegant. Use Markdown for formatting.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.8,
      }
    });

    return response.text || "I'm having trouble connecting to your garden advisor, but remember: plenty of sun and regular water are the secrets to success!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Your garden is full of potential! Start with well-drained soil and check the back of your seed packets for specific depth instructions.";
  }
}
