const TYPE_LABELS = {
  PER: 'Person',
  ORG: 'Organization',
  LOC: 'Location',
  MISC: 'Miscellaneous',
}

function buildSegments(text, entities) {
  if (!entities || entities.length === 0) return [{ text, type: null }]

  const segments = []
  let cursor = 0

  const sorted = [...entities].sort((a, b) => a.start - b.start)

  for (const entity of sorted) {
    if (entity.start > cursor) {
      segments.push({ text: text.slice(cursor, entity.start), type: null })
    }
    if (entity.end > cursor) {
      const start = Math.max(cursor, entity.start)
      segments.push({
        text: text.slice(start, entity.end),
        type: entity.entity_group,
        score: entity.score,
      })
      cursor = entity.end
    }
  }

  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor), type: null })
  }

  return segments
}

export default function NERHighlighter({ result }) {
  const { text, entities = [] } = result
  const segments = buildSegments(text, entities)
  const usedTypes = [...new Set(entities.map((e) => e.entity_group))]

  return (
    <section className="panel">
      <div className="panel-header">
        <span className="panel-title">Named Entity Recognition</span>
        <span className="tab-count">{entities.length}</span>
      </div>

      {entities.length === 0 ? (
        <p className="no-entities">No named entities detected in this text.</p>
      ) : (
        <>
          <div className="ner-text">
            {segments.map((seg, i) =>
              seg.type ? (
                <span
                  key={i}
                  className="ner-entity"
                  data-type={seg.type}
                  title={`${TYPE_LABELS[seg.type] || seg.type} · ${(seg.score * 100).toFixed(0)}% confidence`}
                >
                  <span>{seg.text}</span>
                  <span className="ner-tag">{seg.type}</span>
                </span>
              ) : (
                <span key={i}>{seg.text}</span>
              )
            )}
          </div>

          <div className="ner-legend">
            {usedTypes.map((type) => (
              <div key={type} className="ner-legend-item">
                <span className={`ner-legend-code ${type}`}>{type}</span>
                <span>{TYPE_LABELS[type] || type}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}
