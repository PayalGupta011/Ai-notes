import { FileText, Trash2 } from "lucide-react";

function TextEditor({ notes, setNotes, onClear, loading, canClear }) {
  return (
    <div className="editor-card">
      <label className="section-heading" htmlFor="study-notes">
        <FileText size={20} aria-hidden="true" />
        Your notes
      </label>

      <textarea
        id="study-notes"
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="Paste your study notes here…"
        rows={10}
        readOnly={loading}
      />

      <div className="editor-footer">
        <span>{notes.length.toLocaleString()} characters</span>
        <button type="button" className="clear-btn" onClick={onClear} disabled={loading || !canClear}>
          <Trash2 size={16} aria-hidden="true" /> Clear
        </button>
      </div>
    </div>
  );
}

export default TextEditor;
