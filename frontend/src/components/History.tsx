import { useEffect, useState } from 'react'
import './History.css'

interface HistoryEntry {
  id: number
  timestamp: number
  user: string
  oreb: string
}

function History() {
  const [history, setHistory] = useState<HistoryEntry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      const response = await fetch('/api/history')
      const data = await response.json()
      setHistory(data.history || [])
    } catch (error) {
      console.error('Failed to fetch history:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp * 1000)
    return date.toLocaleString()
  }

  if (loading) {
    return <div className="history-loading">Loading...</div>
  }

  if (history.length === 0) {
    return <div className="history-empty">No conversation history yet</div>
  }

  return (
    <div className="history">
      <div className="history-header">
        <button onClick={fetchHistory} className="refresh-button">
          Refresh
        </button>
      </div>
      <div className="history-list">
        {history.map((entry) => (
          <div key={entry.id} className="history-entry">
            <div className="entry-time">{formatTime(entry.timestamp)}</div>
            <div className="entry-user">{entry.user}</div>
            <div className="entry-oreb">
              <span className="oreb-label">Oreb:</span> {entry.oreb}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default History

