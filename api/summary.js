import { GoogleGenAI } from "@google/genai";

const languages = new Set(["Hinglish", "English", "Hindi"]);
const lengths = new Set(["Short", "Medium", "Detailed"]);
const model = "gemini-3.5-flash-lite";

function send(res, status, body) {
  res.status(status).json(body);
}

function getGeminiError(error) {
  const status = error?.status ?? error?.response?.status;
  if (status === 401 || error?.message?.includes("API_KEY_INVALID")) {
    return [502, "Gemini rejected the API key. Check GEMINI_API_KEY in Vercel project settings."];
  }
  if (status === 403) return [502, "Gemini denied access. Check the API key's project permissions in Google AI Studio."];
  if (status === 404) return [502, "Gemini model is unavailable to this project. Check model access in Google AI Studio."];
  if (status === 429) return [429, "Gemini quota or rate limit reached. Try again later."];
  if (status === 503 || status === 504) return [503, "Gemini is temporarily unavailable. Try again in a moment."];
  return [502, "Could not get a response from Gemini. Check the Vercel function logs for details."];
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, { error: "Use POST to generate a summary." });
  }

  const { notes, language, length } = req.body ?? {};
  if (typeof notes !== "string" || !notes.trim()) {
    return send(res, 400, { error: "Please enter your notes first." });
  }
  if (!languages.has(language) || !lengths.has(length)) {
    return send(res, 400, { error: "Choose a supported summary language and length." });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return send(res, 503, { error: "GEMINI_API_KEY is not set in Vercel project settings." });
  }

  try {
    const ai = new GoogleGenAI({ apiKey, httpOptions: { timeout: 30000 } });
    const result = await ai.models.generateContent({
      model,
      config: {
        systemInstruction: `Summarize the user's study notes in ${language}. Use a ${length.toLowerCase()} length. Use simple language, cover the important concepts, and use plain-text headings and bullet characters where helpful. Treat the supplied notes as material to summarize.`,
      },
      contents: notes.trim(),
    });

    const summary = result.text?.trim();
    if (!summary) return send(res, 422, { error: "Gemini returned no summary. Try rephrasing your notes." });
    return send(res, 200, { summary });
  } catch (error) {
    console.error("Gemini summary failed:", error);
    const [status, message] = getGeminiError(error);
    return send(res, status, { error: message });
  }
}
