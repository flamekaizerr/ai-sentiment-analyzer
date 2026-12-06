import { useState, useEffect, useCallback } from 'react'
import TextInput from './components/TextInput'
import SentimentCard from './components/SentimentCard'
import EmotionChart from './components/EmotionChart'
import NERHighlighter from './components/NERHighlighter'
import HistoryTable from './components/HistoryTable'
import StatsPanel from './components/StatsPanel'
import { analyzeText, getHistory, deleteHistoryItem, getStats } from './api'

export default function App() {
  const [text, setText]         = useState('')
  const [result, setResult]     = useState(null)
  const [history, setHistory]   = useState([])
  const [stats, setStats]       = useState(null)
  const [isLoading, setLoading] = useState(false)
  const [error, setError]       = useState(null)
  const [activeTab, setTab]     = useState('analyze')
  const [theme, setTheme]       = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch { /* ignore */ }
  }, [theme])

  const fetchHistory = useCallback(async () => {
    try {
      const { data } = await getHistory()
      setHistory(data)
    } catch { /* ignore */ }
  }, [])

  const fetchStats = useCallback(async () => {
    try {
      const { data } = await getStats()
      setStats(data)
    } catch { /* ignore */ }
  }, [])

  useEffect(() => {
    fetchHistory()
    fetchStats()
  }, [fetchHistory, fetchStats])

  const handleAnalyze = async () => {
    if (!text.trim()) return
    setLoading(true)
    setError(null)

    try {
      const { data } = await analyzeText(text)
      setResult(data)
      await Promise.all([fetchHistory(), fetchStats()])
    } catch (err) {
      const msg = err?.response?.data?.detail || 'Failed to connect to the backend. Verify that the API server is running on port 8000.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteHistoryItem(id)
      await Promise.all([fetchHistory(), fetchStats()])
      if (result && history.find((h) => h.id === id && h.text === result.text)) {
        setResult(null)
      }
    } catch {
      setError('Failed to delete record.')
    }
  }

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-brand">
          <h1 className="topbar-title">Sentiment Analyzer</h1>
          <p className="topbar-subtitle">Sentiment polarity, emotion breakdown, and named entity extraction</p>
        </div>
        <div className="topbar-actions">
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </button>
        </div>
      </header>

      <nav className="tabs" role="tablist">
        {[
          { id: 'analyze', label: 'Analyze' },
          { id: 'history', label: 'History', count: history.length },
          { id: 'stats', label: 'Stats' },
        ].map((tab) => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            role="tab"
            aria-selected={activeTab === tab.id}
            className={`tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setTab(tab.id)}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && tab.count > 0 && (
              <span className="tab-count">{tab.count}</span>
            )}
          </button>
        ))}
      </nav>

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
          <button
            type="button"
            className="error-dismiss"
            onClick={() => setError(null)}
          >
            Dismiss
          </button>
        </div>
      )}

      {activeTab === 'analyze' && (
        <>
          <TextInput
            text={text}
            setText={setText}
            onAnalyze={handleAnalyze}
            isLoading={isLoading}
          />

          {result && (
            <>
              <div className="results-grid">
                <SentimentCard result={result} />
                <EmotionChart result={result} />
              </div>
              <NERHighlighter result={result} />
            </>
          )}

          {!result && !isLoading && (
            <div className="empty-state empty-state-bordered">
              <p>Enter text above or select a sample, then click Analyze text to inspect sentiment, emotion, and entities.</p>
            </div>
          )}
        </>
      )}

      {activeTab === 'history' && (
        <HistoryTable history={history} onDelete={handleDelete} />
      )}

      {activeTab === 'stats' && (
        <StatsPanel stats={stats} />
      )}

      <footer className="footer">
        <div>
          <a href="https://huggingface.co" target="_blank" rel="noreferrer">HuggingFace Transformers</a>
          {' · '}
          <a href="https://fastapi.tiangolo.com" target="_blank" rel="noreferrer">FastAPI</a>
          {' · '}
          <a href="https://react.dev" target="_blank" rel="noreferrer">React</a>
        </div>
        <div className="footer-models">
          twitter-roberta-base-sentiment · emotion-english-distilroberta · bert-base-NER
        </div>
      </footer>
    </div>
  )
}
