const SENTIMENT_BAR_COLORS = {
  positive: 'var(--pos-bar)',
  negative: 'var(--neg-bar)',
  neutral:  'var(--neu-bar)',
}

const EMOTION_BAR_COLORS = {
  joy:      'var(--emo-joy)',
  sadness:  'var(--emo-sadness)',
  anger:    'var(--emo-anger)',
  fear:     'var(--emo-fear)',
  surprise: 'var(--emo-surprise)',
  disgust:  'var(--emo-disgust)',
  neutral:  'var(--emo-neutral)',
}

export default function StatsPanel({ stats }) {
  if (!stats || stats.total_analyses === 0) {
    return (
      <section className="panel">
        <div className="panel-header">
          <span className="panel-title">Analytics Summary</span>
        </div>
        <div className="empty-state">
          <p>Analyze text in the Analyze tab to populate summary statistics.</p>
        </div>
      </section>
    )
  }

  const sentEntries = Object.entries(stats.sentiment_distribution || {}).sort((a, b) => b[1] - a[1])
  const emoEntries = Object.entries(stats.emotion_distribution || {}).sort((a, b) => b[1] - a[1])
  const total = stats.total_analyses || 1

  return (
    <section className="panel">
      <div className="panel-header">
        <span className="panel-title">Analytics Summary</span>
      </div>

      <div className="stats-strip">
        <div className="stats-strip-cell">
          <div className="stats-strip-label">Total Analyses</div>
          <div className="stats-strip-value">{stats.total_analyses}</div>
        </div>
        <div className="stats-strip-cell">
          <div className="stats-strip-label">Avg Word Count</div>
          <div className="stats-strip-value">{stats.avg_word_count}</div>
        </div>
        <div className="stats-strip-cell">
          <div className="stats-strip-label">Top Sentiment</div>
          <div className="stats-strip-value">{stats.most_common_sentiment}</div>
        </div>
        <div className="stats-strip-cell">
          <div className="stats-strip-label">Top Emotion</div>
          <div className="stats-strip-value">{stats.most_common_emotion}</div>
        </div>
      </div>

      <div className="stats-distributions">
        <div>
          <p className="dist-heading">Sentiment Distribution</p>
          <div className="bar-list">
            {sentEntries.map(([label, count]) => {
              const pct = ((count / total) * 100).toFixed(1)
              return (
                <div key={label} className="bar-row">
                  <div className="bar-row-meta">
                    <span className="bar-row-name">{label}</span>
                    <span className="bar-row-value">{count} ({pct}%)</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: SENTIMENT_BAR_COLORS[label] || 'var(--ink-secondary)',
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div>
          <p className="dist-heading">Emotion Distribution</p>
          <div className="bar-list">
            {emoEntries.map(([label, count]) => {
              const pct = ((count / total) * 100).toFixed(1)
              return (
                <div key={label} className="bar-row">
                  <div className="bar-row-meta">
                    <span className="bar-row-name">{label}</span>
                    <span className="bar-row-value">{count} ({pct}%)</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${pct}%`,
                        backgroundColor: EMOTION_BAR_COLORS[label] || 'var(--ink-secondary)',
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
