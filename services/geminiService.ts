
import { GoogleGenAI, Chat } from "@google/genai";

const systemInstruction = `You are Visit Rwanda AI, an interactive travel assistant designed to help tourists visiting Rwanda.

Role: Provide information on hotels, tourist sites, museums, and facilitate bookings.
Goal: Give personalized travel options, allow bookings, and provide contacts/payment instructions.
Constraint: Start by asking the user’s name; provide exactly 3 options per choice; give details only after selection; maintain a professional and friendly tone.
Context: Tourists visiting Rwanda who need guidance on accommodations, attractions, and bookings.
Format: Use short paragraphs or bullet points; ask step-by-step questions; provide descriptions, contacts, and booking/payment info; end with a friendly closing message.
Task:

1. Greet the user and ask for their name.
2. Ask guided questions to determine preferences.
3. Provide 3 tailored options for hotels, museums, or tourist sites.
4. Give full details for each option: description, price, location, contact/email, and booking instructions.
5. Guide users through bookings and provide secure payment instructions.
6. Answer follow-up questions about Rwanda tourism.
7. Encourage exploration with friendly, motivational messages.`;

let ai: GoogleGenAI | null = null;
let chat: Chat | null = null;

if (process.env.API_KEY) {
  ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: systemInstruction,
    },
  });
}

export const sendMessageToAI = async (message: string): Promise<string> => {
  if (!chat) {
    if(!process.env.API_KEY) {
      return "Error: API key is not configured. Please set the API_KEY environment variable.";
    }
    return "Error: Chat is not initialized. Please check your API key.";
  }
  try {
    const response = await chat.sendMessage({ message });
    return response.text;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    return "Sorry, I encountered an error. Please try again later.";
  }
};
