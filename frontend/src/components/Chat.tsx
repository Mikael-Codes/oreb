import { useState } from 'react'
import OrebSprite from './OrebSprite'
import MessageList from './MessageList'
import './Chat.css'

interface Message {
  role: 'user' | 'oreb'
  content: string
  timestamp: number
}

function Chat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [wordIndex, setWordIndex] = useState(0)

  const speakWords = async () => {
    // Animate word 1: idle → speak_1 → speak_2 → speak_1 → idle (750ms)
    setWordIndex(0)
    await new Promise(resolve => setTimeout(resolve, 750))
    
    // Pause between words (200ms)
    await new Promise(resolve => setTimeout(resolve, 200))
    
    // Animate word 2: idle → speak_1 → speak_2 → idle (450ms)
    setWordIndex(1)
    await new Promise(resolve => setTimeout(resolve, 450))
    
    // Done speaking
    setIsSpeaking(false)
    setWordIndex(0)
  }

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      role: 'user',
      content: input,
      timestamp: Date.now()
    }
    setMessages(prev => [...prev, userMessage])
    const currentInput = input
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: currentInput })
      })

      const data = await response.json()
      
      const orebMessage: Message = {
        role: 'oreb',
        content: data.two_words,
        timestamp: data.timestamp
      }
      
      setMessages(prev => [...prev, orebMessage])
      
      // Start speaking animation
      setIsSpeaking(true)
      speakWords()
    } catch (error) {
      console.error('Chat error:', error)
      const errorMessage: Message = {
        role: 'oreb',
        content: 'Try… Again',
        timestamp: Date.now()
      }
      setMessages(prev => [...prev, errorMessage])
      
      // Animate error message too
      setIsSpeaking(true)
      speakWords()
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      sendMessage()
    }
  }

  return (
    <div className="chat">
      <div className="oreb-container">
        <OrebSprite isSpeaking={isSpeaking} wordIndex={wordIndex} />
      </div>

      <div className="chat-messages">
        {messages.length === 0 && (
          <div className="empty-state">
            <p>Ask Oreb anything...</p>
            <p className="hint">(He can only respond in two words)</p>
          </div>
        )}
        <MessageList messages={messages} />
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          disabled={isLoading}
          className="chat-input"
        />
        <button 
          onClick={sendMessage}
          disabled={isLoading}
          className="send-button"
        >
          →
        </button>
      </div>
    </div>
  )
}

export default Chat
