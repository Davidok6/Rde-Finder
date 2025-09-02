
import { GoogleGenAI, Type } from "@google/genai";
import type { RideOption } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const findRides = async (pickup: string, destination: string): Promise<RideOption[]> => {
  const prompt = `
    You are a ride-sharing price aggregator for Nigeria. 
    Given a pickup location "${pickup}" and a destination "${destination}" in Nigeria, generate a realistic list of 3-4 ride-sharing options from services like Uber, Bolt, InDriver, and Rida.
    For each option, provide:
    1.  'serviceName': The name of the ride-sharing service.
    2.  'price': An estimated price in Nigerian Naira (NGN). The prices should be realistic for the distance and vary between services. Do not include currency symbols or commas.
    3.  'duration': An estimated trip duration in minutes.
    4.  'carType': The type of car (e.g., 'Standard Sedan', 'Comfort', 'Keke', 'XL SUV').
    
    Ensure the prices are varied and that the cheapest option is not always the same service.
    Return the data as a valid JSON array.
  `;

  const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        serviceName: { 
          type: Type.STRING,
          description: "Name of the ride service (e.g., Uber, Bolt)."
        },
        price: { 
          type: Type.NUMBER,
          description: "Estimated price in Nigerian Naira (NGN)."
        },
        duration: { 
          type: Type.NUMBER,
          description: "Estimated trip duration in minutes."
        },
        carType: { 
          type: Type.STRING,
          description: "The type of vehicle."
        },
      },
      required: ["serviceName", "price", "duration", "carType"],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.8, // Add some variability
      },
    });

    const jsonText = response.text.trim();
    const rideOptions = JSON.parse(jsonText);

    // Sort by price to make it easier for the UI to find the cheapest
    return rideOptions.sort((a: RideOption, b: RideOption) => a.price - b.price);
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate ride options from Gemini API.");
  }
};
