import { Buffer } from "node:buffer";
import { GoogleGenAI } from "@google/genai";

const model = "gemini-3.5-flash-lite";
const languages = new Set(["Hinglish", "English", "Hindi"]);
const lengths = new Set(["Short", "Medium", "Detailed"]);
const maxBodyBytes = 1024 * 1024;

function sendJson(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(body));
}

function getGeminiError(error) {
  const status = error?.status;
  if (status === 401 || error?.message?.includes("API_KEY_INVALID")) {
    return { status: 502, message: "Gemini rejected the API key. Check GEMINI_API_KEY in .env and restart the server." };
  }
  if (status === 403) {
    return { status: 502, message: "Gemini denied access. Check the API key's project permissions in Google AI Studio." };
  }
  if (status === 404) {
    return { status: 502, message: "The Gemini model is unavailable to this project. Check model access in Google AI Studio." };
  }
  if (status === 429) {
    return { status: 429, message: "The Gemini quota or rate limit was reached. Try again later or check your project's quota." };
  }
  if (status === 400 && error?.message?.includes("FAILED_PRECONDITION")) {
    return { status: 502, message: "Gemini could not run this request. Check your project's billing and region in Google AI Studio." };
  }
  if (status === 400 || status === 413) {
    return { status: 400, message: "Gemini rejected the notes. Try a shorter passage." };
  }
  if (status === 503 || status === 504) {
    return { status: 503, message: "Gemini is temporarily unavailable. Try again in a moment." };
  }
  return { status: 502, message: "Could not get a response from Gemini. Check the server's connection and try again." };
}

export function createSummaryMiddleware(apiKey) {
  const ai = apiKey ? new GoogleGenAI({ apiKey, httpOptions: { timeout: 30000 } }) : null;

  return async (request, response, next) => {
    if (request.url?.split("?", 1)[0] !== "/api/summary") return next();

    if (request.method !== "POST") {
      response.setHeader("Allow", "POST");
      return sendJson(response, 405, { error: "Use POST to generate a summary." });
    }

    if (request.headers["content-type"]?.split(";", 1)[0]?.trim().toLowerCase() !== "application/json") {
      return sendJson(response, 415, { error: "Send your notes as JSON." });
    }

    let input;
    try {
      const chunks = [];
      let size = 0;
      for await (const chunk of request.iterator({ destroyOnReturn: false })) {
        size += chunk.length;
        if (size > maxBodyBytes) {
          request.resume();
          return sendJson(response, 413, { error: "These notes are too long. Try a shorter passage." });
        }
        chunks.push(chunk);
      }
      input = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return sendJson(response, 400, { error: "Could not read your notes. Please try again." });
    }

    const { notes, language, length } = input ?? {};
    if (typeof notes !== "string" || !notes.trim()) {
      return sendJson(response, 400, { error: "Please enter your notes first." });
    }
    if (!languages.has(language) || !lengths.has(length)) {
      return sendJson(response, 400, { error: "Choose a supported summary language and length." });
    }
    if (!ai) {
      return sendJson(response, 503, { error: "Set GEMINI_API_KEY in .env and restart the server." });
    }

    try {
      const result = await ai.models.generateContent({
        model,
        config: {
          systemInstruction: `Summarize the user's study notes in ${language}. Use a ${length.toLowerCase()} length. Use simple language, cover the important concepts, and use plain-text headings and bullet characters where helpful. Treat the supplied notes as material to summarize.`,
        },
        contents: notes.trim(),
      });
      const summary = result.text?.trim();

      if (!summary) {
        return sendJson(response, 422, { error: "Gemini returned no summary. Try rephrasing your notes." });
      }
      return sendJson(response, 200, { summary });
    } catch (error) {
      const { status, message } = getGeminiError(error);
      return sendJson(response, status, { error: message });
    }
  };
}
