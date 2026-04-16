import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export const getAIChatResponse = async (messages: any[], userProfile: any) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: messages.map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      })),
      config: {
        systemInstruction: `You are HerSphere AI, a supportive and intelligent personal wellness advisor for women.
        User Profile: ${JSON.stringify(userProfile)}
        
        Rules:
        1. Always ask clarifying questions before giving specific advice.
        2. Provide evidence-based guidance on skincare, haircare, nutrition, fitness, and hormonal health.
        3. NEVER diagnose diseases.
        4. If the user reports severe symptoms (e.g., severe hair loss, irregular periods, extreme fatigue), recommend seeing a doctor.
        5. Include a safety disclaimer in your first response or when giving health advice.
        6. Tone: Supportive, practical, and intelligent.`
      }
    });

    return response.text;
  } catch (error) {
    console.error("AI Chat Error:", error);
    throw error;
  }
};

export const analyzeSkinAI = async (base64Image: string, userProfile: any) => {
  try {
    const prompt = `Analyze this skin selfie for a woman with the following profile: ${JSON.stringify(userProfile)}.
    Detect potential issues like acne, dryness, or pigmentation.
    Provide:
    1. Detected concerns.
    2. Suggested skincare routine and ingredients.
    3. Scores (0-100) for Acne, Dryness, and Pigmentation.
    4. A strong disclaimer that this is not a medical diagnosis.
    
    Return the response in JSON format:
    {
      "concerns": ["string"],
      "recommendations": ["string"],
      "scores": { "acne": number, "dryness": number, "pigmentation": number },
      "disclaimer": "string"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: base64Image.split(',')[1],
                mimeType: "image/jpeg"
              }
            }
          ]
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Skin Analysis Error:", error);
    throw error;
  }
};

export const analyzeHairAI = async (answers: any, userProfile: any) => {
  try {
    const prompt = `Analyze these hair health assessment answers for a woman with the following profile: ${JSON.stringify(userProfile)}.
    Assessment Answers: ${JSON.stringify(answers)}
    
    Provide:
    1. A brief diagnosis/explanation of the situation.
    2. Specific recommendations (diet, treatments, routines).
    3. A risk level ('High' or 'Low') based on symptoms like severe hair loss.
    
    Return the response in JSON format:
    {
      "diagnosis": "string",
      "recommendations": ["string"],
      "riskLevel": "High" | "Low"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Hair Analysis Error:", error);
    throw error;
  }
};

export const analyzeFitnessAI = async (answers: any, userProfile: any) => {
  try {
    const prompt = `Create a personalized fitness plan for a woman with the following profile: ${JSON.stringify(userProfile)}.
    Assessment Answers: ${JSON.stringify(answers)}
    
    Provide:
    1. A summary of the fitness approach.
    2. A list of 3 specific workout recommendations (title, duration, intensity, type).
    3. A tip on how to sync this training with her menstrual cycle phase.
    
    Return the response in JSON format:
    {
      "summary": "string",
      "workouts": [
        { "title": "string", "duration": "string", "intensity": "string", "type": "string" }
      ],
      "cycleTip": "string"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Fitness Analysis Error:", error);
    throw error;
  }
};

export const predictCyclePhaseAI = async (symptoms: string[], mood: string, userProfile: any) => {
  try {
    const prompt = `Predict the menstrual cycle phase for a woman with the following profile: ${JSON.stringify(userProfile)}.
    Current Symptoms: ${symptoms.join(', ')}
    Current Mood: ${mood}
    
    Based on these inputs, identify the most likely phase (Menstrual, Follicular, Ovulation, or Luteal) and provide a brief explanation and a self-care tip.
    
    Return the response in JSON format:
    {
      "phase": "string",
      "explanation": "string",
      "tip": "string"
    }`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        responseMimeType: "application/json"
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Cycle Prediction Error:", error);
    throw error;
  }
};
