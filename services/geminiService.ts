
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getSecurityAssessment = async (content: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following IT project communication for sensitive data or security risks: "${content}"`,
      config: {
        systemInstruction: "You are a cybersecurity expert analyzing internal IT communications. Provide a short, structured risk assessment.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskLevel: { type: Type.STRING, description: "Low, Medium, or High" },
            threats: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["riskLevel", "threats", "recommendations"]
        }
      }
    });
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Security Error:", error);
    return null;
  }
};

export const explainEncryption = async (algorithm: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Explain the technical benefits and use cases of ${algorithm} in IT project communication.`,
      config: {
        systemInstruction: "You are a senior cryptographer. Explain complex topics simply for developers and managers."
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Explanation Error:", error);
    return "Failed to fetch explanation.";
  }
};
