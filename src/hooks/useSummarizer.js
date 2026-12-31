
import { useState } from "react";
import { generateSummary } from "../services/gemini";

function useSummarizer() {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const summarizeNotes = async (notes, language, length) => {
    if (!notes.trim()) {
      setError("Please enter your notes first.");
      return;
    }

    setLoading(true);
    setError("");
    setSummary("");

    try {
      const result = await generateSummary({
        notes,
        language,
        length,
      });

      setSummary(result || "No summary generated.");
    } catch (err) {
      console.error("Gemini API Error:", err);

      setError(err instanceof Error ? err.message : "Unable to generate summary. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return {
    summary,
    loading,
    error,
    summarizeNotes,
    setSummary,
  };
}

export default useSummarizer;
