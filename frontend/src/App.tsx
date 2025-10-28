import { useState } from 'react'
import Chat from './components/Chat'
import History from './components/History'
import './App.css'

function App() {
  const [showHistory, setShowHistory] = useState(false)

  return (
    <div className="app">
      <div className="header">
        <h1>🦜 Oreb</h1>
        <button onClick={() => setShowHistory(!showHistory)}>
          {showHistory ? 'Chat' : 'History'}
        </button>
      </div>
      
      {showHistory ? <History /> : <Chat />}
    </div>
  )
}

export default App

