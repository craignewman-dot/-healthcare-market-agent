
import { GoogleGenAI, Type } from "@google/genai";
import { ServiceLineData, MarketKPIs, StrategicRecommendation, SystemInfo } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

/**
 * Uses Google Search to discover key information about a health system.
 */
export const discoverHealthSystem = async (name: string, website: string): Promise<SystemInfo> => {
  try {
    const prompt = `
      Research the health system "${name}" using their website "${website}" and other public records.
      Identify their top 4-5 major medical service lines (e.g., Cardiovascular, Oncology, etc.) and their primary market area/regions.
      Return the data in the specified JSON format.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview", // Use pro for better search integration
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            website: { type: Type.STRING },
            marketContext: { type: Type.STRING, description: "A brief summary of their primary market and recent strategic focus." },
            discoveredServiceLines: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "List of 4-5 top clinical service lines found."
            },
          },
          required: ['name', 'website', 'marketContext', 'discoveredServiceLines'],
        },
      },
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error discovering health system:", error);
    // Fallback if search fails or key is missing search capability
    return {
      name: name || "Selected Health System",
      website: website || "N/A",
      marketContext: "Regional multi-specialty healthcare provider with a focus on value-based care.",
      discoveredServiceLines: ["Cardiovascular", "Oncology", "Orthopedics", "Neurology", "Women's Health"]
    };
  }
};

export const generateStrategicInsights = async (
  serviceLines: ServiceLineData[],
  kpis: MarketKPIs,
  systemName: string
): Promise<StrategicRecommendation[]> => {
  try {
    const prompt = `
      Act as a high-level healthcare strategy consultant for the CEO of ${systemName}. 
      Analyze the following market data and provide 3 specific, actionable strategic recommendations.
      
      Health System Data:
      - Total Market Share: ${kpis.totalMarketShare}%
      - YoY Growth: ${kpis.yoyGrowth}%
      - Patient Leakage: ${kpis.leakageRate}%
      - Service Lines: ${JSON.stringify(serviceLines.map(s => ({ name: s.name, share: s.marketShare, growth: s.growth })))}
      
      Focus on growth opportunities, addressing competitors, and reducing leakage specifically for ${systemName}.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              priority: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] },
              category: { type: Type.STRING, enum: ['Expansion', 'Retention', 'Operations'] },
            },
            required: ['title', 'description', 'priority', 'category'],
          },
        },
      },
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error generating strategic insights:", error);
    return [
      {
        title: `Optimize ${serviceLines[0]?.name || 'Primary'} Service Line`,
        description: "Focus on reducing physician burnout and improving patient access points.",
        priority: "High",
        category: "Operations"
      }
    ];
  }
};
