import { GoogleGenAI } from "@google/genai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { type, language, details } = req.body || {};

    if (!details) {
      return res.status(400).json({ error: "Please enter your prompt." });
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Write a ${type} in ${language}. Details: ${details}. Return only the text.`
    });

    return res.status(200).json({
      text: response.text
    });

  } catch (error) {
    console.error("GLOW AI ERROR:", error);

    return res.status(500).json({
      error: "GLOW AI could not generate content. Please try again."
    });
  }
}
