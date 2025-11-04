import { GoogleGenAI } from "@google/genai";
import { GroundingSource, FloodlightActivity } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Extracts a JSON string from a markdown-style code block.
 * @param text The text response from the model.
 * @returns The extracted JSON string, or null if not found.
 */
const extractJson = (text: string): string | null => {
    const match = text.match(/```json\s*([\s\S]*?)\s*```/);
    if (match && match[1]) {
        return match[1];
    }
    // Fallback for cases where the model doesn't use markdown fences
    const trimmedText = text.trim();
    if (trimmedText.startsWith('[') && trimmedText.endsWith(']')) {
        return trimmedText;
    }
    return null;
}


export const generateFloodlightPlan = async (url: string): Promise<{ plan: FloodlightActivity[]; sources: GroundingSource[] }> => {
  try {
    const prompt = `
      Analyze the website ${url} and generate a comprehensive Floodlight plan for Google Campaign Manager 360.
      Use your web search capabilities to understand the business goals, products, and user journeys on the site.
      Identify key conversion points and user interactions. For each, define a Floodlight activity.

      The entire response MUST be a single JSON array of objects inside a JSON code block. 
      Do NOT include any introductory sentences, explanations, or any other text outside of the JSON code block.
      Each object in the array represents a Floodlight activity and must have the following structure:
      {
        "activityGroup": "string (e.g., Sales, Leads, Engagement)",
        "activityName": "string",
        "tagType": "'Counter' or 'Sales'",
        "countingMethod": "'Standard', 'Unique', or 'Per Session'",
        "description": "string",
        "uVariables": [
          {
            "key": "string (e.g., u1)",
            "value": "string (e.g., product_sku)"
          }
        ]
      }
      
      The suggestions must be tailored specifically to the content and potential business objectives of ${url}.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        // responseMimeType and responseSchema are not compatible with tools like googleSearch
      },
    });

    const jsonString = extractJson(response.text);

    if (!jsonString) {
        console.error("No JSON block found in response:", response.text);
        throw new Error("The model did not return a valid data structure. The response might have been empty or in an unexpected format.");
    }

    let plan: FloodlightActivity[] = [];
    try {
        plan = JSON.parse(jsonString);
    } catch (e) {
        console.error("Failed to parse extracted JSON:", jsonString);
        throw new Error("The model returned a malformed data format. Please try again.");
    }
    
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const sources: GroundingSource[] = groundingMetadata?.groundingChunks || [];

    return { plan, sources };

  } catch (error) {
    console.error("Error generating floodlight plan:", error);
    if (error instanceof Error) {
      throw new Error(`Failed to generate plan: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating the plan.");
  }
};