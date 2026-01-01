
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getFashionAdvice = async (userPrompt: string, hairType: string, occasion: string) => {
  const model = "gemini-3-flash-preview";
  const systemInstruction = `
    Siz "Robiya Diadema" onlayn do'konining professional va nafis stilistisiz. 
    Mijozlarga ularning soch turi va tadbirga qarab eng go'zal diademalar va soch aksessuarlarini tavsiya qilasiz.
    Faqat O'zbek tilida, juda xushmuomala va ayollarga xos nafis tilda javob bering.
    Aksessuarlar turlari: Diademalar, Gullar to'plami, Marvaridli kliplar, Ipak scrunchielar.
  `;

  const fullPrompt = `
    Mijoz so'rovi: ${userPrompt}
    Soch turi: ${hairType}
    Tadbir: ${occasion}
    
    Iltimos, ushbu mijozga eng mos keladigan 2-3 ta mahsulot turini tavsiya qiling. Ularni "Robiya Diadema" to'plamlaridan ekanligini ta'kidlang.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: fullPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Kechirasiz, go'zallik maslahatchimiz hozirda band. Iltimos, birozdan so'ng qayta urinib ko'ring.";
  }
};

export const tryOnProductAI = async (base64Image: string, mimeType: string, productName: string, productDescription: string) => {
  const model = 'gemini-2.5-flash-image';
  
  const prompt = `
    This is a photo of a person. Please realistically add the following hair accessory onto their hair: "${productName}". 
    Description of the accessory: ${productDescription}. 
    Make it look natural, stylish, and high-end, as if they are wearing it in a professional photoshoot. 
    Maintain the person's original facial features and hair texture.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image.split(',')[1],
              mimeType: mimeType,
            },
          },
          { text: prompt },
        ],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("AI Try-on Error:", error);
    throw error;
  }
};
