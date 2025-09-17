
import { GoogleGenAI } from "@google/genai";
import { GEMINI_MODEL_NAME, INITIAL_SYSTEM_PROMPT, RESPONSE_SCHEMA } from '../constants';
import type { StorySegment, StoryHistoryItem } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

function buildPrompt(history: StoryHistoryItem[]): string {
    if (history.length === 0) {
        return "Hãy bắt đầu câu chuyện. Tạo ra tình huống đầu tiên.";
    }

    const historyText = history.map(item => `Bối cảnh: "${item.story}"\nNgười chơi đã chọn: "${item.choice}"`).join('\n\n');
    return `${historyText}\n\nDựa vào lựa chọn cuối cùng, hãy tạo ra diễn biến tiếp theo.`;
}

export const getNextStorySegment = async (history: StoryHistoryItem[]): Promise<StorySegment> => {
    try {
        const userPrompt = buildPrompt(history);

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL_NAME,
            contents: userPrompt,
            config: {
                systemInstruction: INITIAL_SYSTEM_PROMPT,
                responseMimeType: "application/json",
                responseSchema: RESPONSE_SCHEMA,
                temperature: 0.9,
            },
        });

        const jsonText = response.text.trim();
        const parsedResponse = JSON.parse(jsonText) as StorySegment;
        
        // Basic validation
        if (!parsedResponse.story || !Array.isArray(parsedResponse.choices) || parsedResponse.choices.length !== 3 || !parsedResponse.outcome) {
            throw new Error("Invalid JSON structure received from API.");
        }

        return parsedResponse;
    } catch (error) {
        console.error("Error fetching story segment from Gemini:", error);
        throw new Error("Không thể kết nối với crush. Vui lòng thử lại!");
    }
};
