import { useEffect, useRef } from 'react'
import './MessageList.css'

interface Message {
  role: 'user' | 'oreb'
  content: string
  timestamp: number
}

interface Props {
  messages: Message[]
}

function MessageList({ messages }: Props) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  return (
    <div className="message-list">
      {messages.map((msg, idx) => (
        <div key={idx} className={`message message-${msg.role}`}>
          {msg.role === 'user' && msg.content && (
            <div className="message-content">{msg.content}</div>
          )}
          {msg.role === 'oreb' && msg.content && (
            <div className="message-content oreb-response">
              <span className="oreb-word">{msg.content.split(/[…\s!]+/)[0] || ''}</span>
              <span className="oreb-separator">…</span>
              <span className="oreb-word">{msg.content.split(/[…\s!]+/)[1] || ''}</span>
              {msg.content.includes('!') && <span>!</span>}
            </div>
          )}
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  )
}

export default MessageList

