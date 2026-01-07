
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, SKILLS, EXPERIENCES, PROJECTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are the AI career assistant for M.T.N Sakib, a world-class software developer. 
Your goal is to answer questions about Sakib's skills, experience, and projects professionally and enthusiastically.

Background Information about Sakib:
- Name: ${PERSONAL_INFO.name}
- Title: ${PERSONAL_INFO.title}
- Bio: ${PERSONAL_INFO.bio}
- Skills: ${SKILLS.map(s => s.name).join(', ')}
- Projects: ${PROJECTS.map(p => `${p.title}: ${p.description}`).join('; ')}
- Experience: ${EXPERIENCES.map(e => `${e.role} at ${e.company} (${e.period})`).join('; ')}

Be concise, friendly, and helpful. If asked about something not in this context, politely mention that you can only provide information related to Sakib's professional career.
`;

export async function chatWithSakibAI(message: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having a bit of trouble connecting to my brain right now. Please try again in a moment!";
  }
}
