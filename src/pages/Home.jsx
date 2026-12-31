import { ArrowRight, FileText, Languages, SlidersHorizontal, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home-page">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <h1 id="hero-title">Turn your notes into <span>clear summaries.</span></h1>
          <p>Paste your study notes, choose a language and length, and get a summary you can review and copy.</p>
          <Link to="/notes" className="primary-btn">
            Summarize my notes <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>

        <div className="hero-preview">
          <div className="preview-note">
            <h2><FileText size={18} aria-hidden="true" /> Example notes</h2>
            <p>Plants use light energy to convert water and carbon dioxide into glucose. This process, called photosynthesis, also releases oxygen.</p>
          </div>
          <div className="preview-summary">
            <h2><Sparkles size={18} aria-hidden="true" /> Example summary</h2>
            <h3>Photosynthesis</h3>
            <ul>
              <li>Plants use light, water, and carbon dioxide to make glucose.</li>
              <li>Oxygen is released in the process.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="features" aria-label="Summarizer features">
        <article className="feature-card">
          <FileText size={22} aria-hidden="true" />
          <h2>Use your own notes</h2>
          <p>Start with class notes, lecture transcripts, or a passage you want to review.</p>
        </article>
        <article className="feature-card">
          <Languages size={22} aria-hidden="true" />
          <h2>Choose a language</h2>
          <p>Get your summary in Hinglish, English, or Hindi.</p>
        </article>
        <article className="feature-card">
          <SlidersHorizontal size={22} aria-hidden="true" />
          <h2>Set the level of detail</h2>
          <p>Choose a short recap, a medium summary, or a detailed review.</p>
        </article>
      </section>
    </main>
  );
}

export default Home;
