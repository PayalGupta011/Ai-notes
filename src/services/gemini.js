export async function generateSummary({ notes, language, length }) {
  let response;
  try {
    response = await fetch("/api/summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes, language, length }),
    });
  } catch {
    throw new Error("Could not reach the summary server. Check your connection and try again.");
  }

  const result = await response.json().catch(() => null);
  if (!result) {
    throw new Error("The summary endpoint is unavailable. Start the app with npm run dev or npm run preview.");
  }

  if (!response.ok) {
    throw new Error(result.error || "Could not generate a summary. Please try again.");
  }

  if (typeof result.summary !== "string" || !result.summary.trim()) {
    throw new Error("No summary was returned. Try shortening or rephrasing your notes.");
  }

  return result.summary;
}
