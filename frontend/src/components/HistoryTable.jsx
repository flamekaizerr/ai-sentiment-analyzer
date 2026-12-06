function formatDate(iso) {
  return new Date(iso).toLocaleString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export default function HistoryTable({ history, onDelete }) {
  if (!history || history.length === 0) {
    return (
      <section className="panel">
        <div className="panel-header">
          <span className="panel-title">Analysis History</span>
        </div>
        <div className="empty-state">
          <p>No analyses recorded yet. Run an analysis in the Analyze tab.</p>
        </div>
      </section>
    )
  }

  return (
    <section className="panel">
      <div className="panel-header">
        <span className="panel-title">Analysis History</span>
        <span className="tab-count">{history.length}</span>
      </div>

      <div className="history-table-wrapper">
        <table className="history-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Text</th>
              <th>Sentiment</th>
              <th>Emotion</th>
              <th>Words</th>
              <th>Date</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {history.map((item) => (
              <tr key={item.id}>
                <td className="history-id">{item.id}</td>
                <td>
                  <div className="history-text" title={item.text}>{item.text}</div>
                </td>
                <td>
                  <span className={`sentiment-pill ${item.sentiment_label}`}>
                    {item.sentiment_label}
                  </span>
                </td>
                <td>
                  <span className="emotion-tag">{item.emotion_label}</span>
                </td>
                <td className="history-num">{item.word_count}</td>
                <td className="history-date">{formatDate(item.created_at)}</td>
                <td style={{ textAlign: 'right' }}>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => onDelete(item.id)}
                    title="Delete record"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
