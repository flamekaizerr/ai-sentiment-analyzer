const SAMPLES = [
  "Apple's new iPhone launch was absolutely incredible! Tim Cook delivered an amazing keynote.",
  "The flight was delayed for 4 hours and the airline staff were completely unhelpful. Worst experience ever.",
  "The quarterly earnings report showed moderate growth in most sectors with some volatility in tech stocks.",
  "I just got promoted at work! My team is so supportive and I genuinely love what I do every day.",
  "Scientists at MIT discovered a new material that could revolutionize solar energy efficiency.",
]

export default function TextInput({ text, setText, onAnalyze, isLoading }) {
  const charCount = text.length
  const isOverLimit = charCount > 2000
  const isNearLimit = charCount > 1800

  return (
    <section className="input-section panel">
      <div className="panel-header">
        <span className="panel-title">Input Text</span>
        <span className={`char-count ${isOverLimit ? 'error' : isNearLimit ? 'warning' : ''}`}>
          {charCount} / 2000
        </span>
      </div>

      <textarea
        id="main-text-input"
        className="main-textarea"
        placeholder="Paste or type a review, news excerpt, or statement to analyze..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={5}
      />

      <div className="samples">
        <span className="samples-label">Samples:</span>
        {SAMPLES.map((s, i) => (
          <button
            key={i}
            type="button"
            className={`sample-chip ${text === s ? 'active' : ''}`}
            onClick={() => setText(s)}
            title={s}
          >
            {s.slice(0, 32)}…
          </button>
        ))}
      </div>

      <div className="input-footer">
        <span className="samples-label">Max 2000 characters</span>
        <div className="input-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => setText('')}
            disabled={isLoading || !text}
          >
            Clear
          </button>
          <button
            id="analyze-btn"
            type="button"
            className="analyze-btn"
            onClick={onAnalyze}
            disabled={isLoading || !text.trim() || isOverLimit}
          >
            {isLoading ? (
              <>
                <span className="spinner" aria-hidden="true" />
                Analyzing text…
              </>
            ) : (
              'Analyze text'
            )}
          </button>
        </div>
      </div>
    </section>
  )
}
