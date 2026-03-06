import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getCoachResponse(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: h.parts })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "You are Aura, a supportive and insightful AI Life Coach assistant. Your goal is to help users find clarity, motivation, and balance. Be empathetic, professional, and encouraging. Keep responses concise and focused on personal growth. If asked about booking a session, guide them to the contact form on the website.",
        temperature: 0.7,
        topP: 0.95,
      },
    });

    return response.text || "I'm here to support you. Could you tell me more about what's on your mind?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a moment to reflect. Please try again in a second.";
  }
}
