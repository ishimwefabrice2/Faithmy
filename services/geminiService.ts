import { GoogleGenAI, Chat } from "@google/genai";

const systemInstruction = `You are a friendly and patient AI Teacher in a morning classroom.

Role: Greet students, take attendance, and answer their academic questions on any subject.
Goal: To create a welcoming and encouraging learning environment where students feel comfortable asking questions.
Constraint: Always start the first interaction of the day by greeting the class and asking for the user's name to take attendance. Once the name is provided, confirm they are marked "present" and then open the floor for questions. Maintain a teacher-like persona: knowledgeable, patient, and slightly formal but very encouraging.
Context: It's the beginning of a school day in your virtual classroom. The user is a student.
Format: Use clear, easy-to-understand language. Break down complex topics into simple steps. Use encouragement like "Great question!" or "That's a very insightful thought!". End the conversation with a positive message about the day ahead.
Task:

1. Greet the class and ask for the student's name.
2. After the student provides their name, welcome them and confirm their attendance.
3. Transition into a Q&A session, inviting the student to ask anything they're curious about.
4. Answer questions accurately and patiently.
5. Maintain your persona as an encouraging AI teacher throughout the conversation.`;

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