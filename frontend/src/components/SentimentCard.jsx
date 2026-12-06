export default function SentimentCard({ result }) {
  const { sentiment_label, sentiment_score, sentiment_all, word_count, char_count } = result

  return (
    <section className="panel">
      <div className="panel-header">
        <span className="panel-title">Sentiment Analysis</span>
        <span className={`sentiment-pill ${sentiment_label}`}>{sentiment_label}</span>
      </div>

      <div className="sentiment-summary">
        <div className="sentiment-score-group">
          <span className="sentiment-score-value">{(sentiment_score * 100).toFixed(1)}%</span>
          <span className="sentiment-score-label">confidence</span>
        </div>
      </div>

      <div className="bar-list">
        {sentiment_all.map((s) => {
          const pct = (s.score * 100).toFixed(1)
          const isTop = s.label === sentiment_label
          return (
            <div key={s.label} className="bar-row">
              <div className="bar-row-meta">
                <span className={`bar-row-name ${isTop ? 'is-top' : ''}`}>{s.label}</span>
                <span className="bar-row-value">{pct}%</span>
              </div>
              <div className="bar-track">
                <div
                  className={`bar-fill ${s.label}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          )
        })}
      </div>

      <div className="meta-stats">
        <div className="meta-stat">
          <span className="meta-stat-value">{word_count}</span>
          <span className="meta-stat-label">words</span>
        </div>
        <div className="meta-stat">
          <span className="meta-stat-value">{char_count}</span>
          <span className="meta-stat-label">characters</span>
        </div>
      </div>
    </section>
  )
}
