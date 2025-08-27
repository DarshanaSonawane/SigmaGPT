import { GoogleGenerativeAI } from "@google/generative-ai";
import "dotenv/config";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Get response from Gemini model
 * @param {string} message - User message
 * @returns {Promise<string>} - Gemini's reply
 */
export const getGeminiAPIResponse = async (message) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent(
      `You are a helpful assistant. Reply to: ${message}`
    );

    return result.response.text();
  } catch (err) {
    console.error("Gemini API Error:", err);
    throw new Error("Something went wrong with Gemini API");
  }
};

export default getGeminiAPIResponse;