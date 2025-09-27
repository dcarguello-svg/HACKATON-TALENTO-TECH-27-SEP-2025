
import { GoogleGenAI } from "@google/genai";

// Assume process.env.API_KEY is configured in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("Gemini API key is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const analyzeHealthData = async (data: unknown, question: string): Promise<string> => {
  if (!API_KEY) {
    return "Error: La clave de API de Gemini no está configurada. La funcionalidad de IA está deshabilitada.";
  }

  const model = 'gemini-2.5-flash';
  
  const prompt = `
    Eres un analista de datos experto en el sector salud. A continuación se te proporciona un conjunto de datos en formato JSON que contiene citas médicas y reportes de síntomas.
    Analiza estos datos para responder la pregunta del usuario de manera concisa y clara. Basa tu respuesta únicamente en los datos proporcionados.

    Contexto de los datos:
    - 'appointments': Lista de citas médicas programadas. Cada cita tiene una especialidad, fecha, y datos demográficos del paciente.
    - 'symptomReports': Lista de reportes de síntomas de la comunidad.

    Datos:
    ${JSON.stringify(data, null, 2)}

    Pregunta del usuario:
    "${question}"

    Tu respuesta debe ser un párrafo breve y directo.
  `;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Lo sentimos, ocurrió un error al procesar tu solicitud con el modelo de IA. Por favor, inténtalo de nuevo más tarde.";
  }
};
