const EMOTION_BAR_COLORS = {
  joy:      'var(--emo-joy)',
  sadness:  'var(--emo-sadness)',
  anger:    'var(--emo-anger)',
  fear:     'var(--emo-fear)',
  surprise: 'var(--emo-surprise)',
  disgust:  'var(--emo-disgust)',
  neutral:  'var(--emo-neutral)',
}

export default function EmotionChart({ result }) {
  const { emotion_all, emotion_label, emotion_score } = result
  const sorted = [...(emotion_all || [])].sort((a, b) => b.score - a.score)

  return (
    <section className="panel">
      <div className="panel-header">
        <span className="panel-title">Emotion Breakdown</span>
      </div>

      <div className="emotion-summary">
        <span className="emotion-top-name">{emotion_label}</span>
        <span className="emotion-top-score">{(emotion_score * 100).toFixed(1)}%</span>
      </div>

      <div className="bar-list">
        {sorted.map((item) => {
          const pct = (item.score * 100).toFixed(1)
          const isTop = item.label === emotion_label
          return (
            <div key={item.label} className="bar-row">
              <div className="bar-row-meta">
                <span className={`bar-row-name ${isTop ? 'is-top' : ''}`}>{item.label}</span>
                <span className="bar-row-value">{pct}%</span>
              </div>
              <div className="bar-track">
                <div
                  className={`bar-fill ${isTop ? 'is-top' : ''}`}
                  style={{
                    width: `${pct}%`,
                    backgroundColor: isTop
                      ? 'var(--accent)'
                      : (EMOTION_BAR_COLORS[item.label] || 'var(--ink-secondary)'),
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
