import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMI_MODEL_NAME = process.env.GEMINI_MODEL_NAME || "gemini-2.5-flash-lite";
const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

const ApiChat = async (req, res) => {
    const { convertation } = req.body;
    try {
        if (!Array.isArray(convertation)) {
            throw new Error("Message must be an array");
        }

        const contents = convertation.map(({ role, text }) => ({
            role,
            parts: [{ text }],
        }));

        const response = await ai.models.generateContent({
            model: GEMI_MODEL_NAME,
            contents,
            config: {
                temperature: 0.9,
                systemInstructions: "Jawab hanya menggunakan bahasa indonesia.."
            }
        });

        res.status(200).json({
            result: response.text
        });


    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

export default ApiChat;