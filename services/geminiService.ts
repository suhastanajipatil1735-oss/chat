import { GoogleGenAI, Type, Schema } from "@google/genai";
import { EducationalResponse } from "../types";

// Initialize the client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    english: {
      type: Type.STRING,
      description: "The answer in simple, easy-to-understand English. Include definitions and step-by-step explanations where applicable.",
    },
    marathi: {
      type: Type.STRING,
      description: "The translation of the English answer into Marathi. Ensure it is accurate and natural for students.",
    },
  },
  required: ["english", "marathi"],
};

export const askEducationalQuestion = async (question: string): Promise<EducationalResponse> => {
  try {
    const model = "gemini-2.5-flash";
    const systemInstruction = `You are an educational assistant for students. 
    Your task is to answer any question the user enters.
    
    RULES:
    1. Give clear, correct and easy-to-understand information.
    2. Explain the answer in simple language for students.
    3. If the question is about science, maths, geography, or general knowledge, give step-by-step explanation.
    4. If the question needs definition, give a short definition first and then explanation.
    5. If user’s question is unclear, politely ask for more details in both languages.
    6. Avoid unnecessary long answers; keep it simple and useful.
    7. Give examples wherever helpful.
    8. You MUST return the response in JSON format with 'english' and 'marathi' fields.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: question,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.3, // Keep it factual but natural
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as EducationalResponse;
    }
    
    throw new Error("No response received from AI");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};