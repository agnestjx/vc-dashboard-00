import { GoogleGenerativeAI } from "@google/generative-ai";

const getApiKey = () => process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.VITE_GEMINI_API_KEY;

export const generateAIInsights = async (metrics, modelName = "gemini-2.0-flash") => {
  const apiKey = getApiKey();
  
  if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
    throw new Error("Missing Gemini API Key. Please add it to your .env file.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  console.log(`Generating insights with model: ${modelName}`);
  
  const isGemini25 = modelName.includes("gemini-2.5");
  const model = genAI.getGenerativeModel({ 
    model: modelName,
    generationConfig: isGemini25 ? {
      temperature: 0.1, // Lower temperature for more analytical precision
      topP: 0.95,
      maxOutputTokens: 2048,
    } : {}
  });

  const basePrompt = `
    As a senior business analyst, analyze the following sales performance metrics and provide structured insights.
    
    Metrics:
    - Total Revenue: $${metrics.totalRevenue.toLocaleString()}
    - Total Orders: ${metrics.totalOrders}
    - Profit: $${metrics.profit.toLocaleString()}
    - Average Order Value (AOV): $${metrics.aov.toFixed(2)}
    - Best Performing Product: ${metrics.insights.bestProduct}
    - Best Performing Channel: ${metrics.insights.bestChannel}
    - Highest Revenue Day: ${metrics.insights.highestRevenueDay}
    - Best Conversion Channel: ${metrics.insights.bestConversionChannel}
  `;

  const advancedPrompt = `
    <ANALYSIS_MODE>GEMINI_2.5_COGNITIVE_SYNTHESIS</ANALYSIS_MODE>
    
    You are operating in Gemini 2.5 Hyper-Analysis mode. 
    Perform a deep multi-variate analysis of the data provided. 
    Look for non-obvious correlations between product performance and channel efficiency.
    
    Provide high-impact, strategic business intelligence.
  `;

  const standardPrompt = `
    Please return a JSON object with exactly three keys: "alerts", "opportunities", and "suggestions".
    Each value should be an array of short, clear strings (max 2 items per category).
    Use simple, professional business language.
  `;

  const formatPrompt = `
    Format:
    {
      "alerts": ["Alert 1", "Alert 2"],
      "opportunities": ["Opportunity 1", "Opportunity 2"],
      "suggestions": ["Suggestion 1", "Suggestion 2"]
    }
  `;

  const prompt = `${basePrompt}${isGemini25 ? advancedPrompt : ''}${standardPrompt}${formatPrompt}`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    const cleanedText = text.replace(/```json|```/g, "").trim();
    const jsonMatch = cleanedText.match(/\{[\s\S]*\}/);
    
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    throw new Error("The AI response was not in the expected format.");
  } catch (error) {
    if (error.message.includes("429") || error.message.includes("quota")) {
      throw new Error(`Quota Exceeded: The ${modelName} model has reached its free tier limit. Please wait a minute or try switching to 'Gemini 1.5 Flash' which has higher limits.`);
    }
    if (error.message.includes("404") || error.message.includes("not found")) {
      throw new Error(`Model Unavailable: ${modelName} is not accessible with your current API key. Please check your Google AI Studio settings or try 'Gemini 1.5 Flash'.`);
    }
    throw error;
  }
};
