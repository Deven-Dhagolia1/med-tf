import { GoogleGenAI, Type } from "@google/genai";
import { Language, SymptomResult, SummaryResult } from "../types";
import { getSystemPrompt } from "../constants";

// Initialize the client strictly with process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Chat with MediBot
 */
export const sendChatMessage = async (
  history: { role: 'user' | 'model'; parts: { text: string }[] }[],
  message: string,
  language: Language
) => {
  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemPrompt(language),
        temperature: 0.7,
      },
      history: history,
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Chat Error:", error);
    throw new Error("Failed to get response from MediBot.");
  }
};

/**
 * Check Symptoms
 */
export const checkSymptoms = async (symptoms: string, language: Language): Promise<SymptomResult> => {
  const prompt = `
    Analyze the following symptoms: "${symptoms}".
    Provide a structured analysis for educational purposes.
    1. List 3 possible conditions (generic).
    2. Assess urgency (Low, Medium, High).
    3. Provide 3 general care tips.
    4. Write a specific message advising when to see a doctor.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: getSystemPrompt(language),
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            possibleConditions: { type: Type.ARRAY, items: { type: Type.STRING } },
            urgencyLevel: { type: Type.STRING, enum: ["Low", "Medium", "High"] },
            careTips: { type: Type.ARRAY, items: { type: Type.STRING } },
            consultDoctorMessage: { type: Type.STRING }
          },
          required: ["possibleConditions", "urgencyLevel", "careTips", "consultDoctorMessage"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    return JSON.parse(text) as SymptomResult;
  } catch (error) {
    console.error("Symptom Check Error:", error);
    throw new Error("Unable to analyze symptoms.");
  }
};

/**
 * Summarize Medical Report
 */
export const summarizeReport = async (reportText: string, language: Language): Promise<SummaryResult> => {
  const prompt = `
    Summarize this medical text/report: "${reportText}".
    Simplify complex jargon.
    Highlight key values.
    Identify concern areas.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: getSystemPrompt(language),
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mainCondition: { type: Type.STRING },
            importantValues: { type: Type.ARRAY, items: { type: Type.STRING } },
            concernAreas: { type: Type.ARRAY, items: { type: Type.STRING } },
            suggestedCheckups: { type: Type.ARRAY, items: { type: Type.STRING } },
            simpleSummary: { type: Type.STRING }
          },
          required: ["mainCondition", "importantValues", "concernAreas", "suggestedCheckups", "simpleSummary"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response text");
    return JSON.parse(text) as SummaryResult;
  } catch (error) {
    console.error("Summary Error:", error);
    throw new Error("Unable to summarize report.");
  }
};

/**
 * Analyze Medical Image
 */
export const analyzeImage = async (base64Image: string, mimeType: string, language: Language): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType
            }
          },
          {
            text: `Analyze this medical image for educational purposes. Describe what is visible. Identify potential anomalies in simple terms. Always end with a strong disclaimer that this is not a diagnosis. Language: ${language}`
          }
        ]
      },
      config: {
        systemInstruction: getSystemPrompt(language),
      }
    });

    return response.text || "Could not analyze image.";
  } catch (error) {
    console.error("Image Analysis Error:", error);
    throw new Error("Unable to analyze image.");
  }
};
