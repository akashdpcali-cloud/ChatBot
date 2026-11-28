import { useState, useRef } from 'react'
import './Chat.css'
import Header from './components/Header'
import ChatHistory from './components/ChatHistory'
import ChatSection from './components/ChatSection'

function Chat() {
  const [historyWidth, setHistoryWidth] = useState(260)
  const [messages, setMessages] = useState([])
  const [activeChatId, setActiveChatId] = useState(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const isResizing = useRef(false)
  const refreshChats = useRef(null)
  const updateTitle = useRef(null)

  function handleMouseDown() {
    isResizing.current = true

    function handleMouseMove(e) {
      if (!isResizing.current) return
      const newWidth = e.clientX
      if (newWidth >= 150 && newWidth <= 500) setHistoryWidth(newWidth)
    }

    function handleMouseUp() {
      isResizing.current = false
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }

  return (
    <div className="chat-page">
      <Header onMenuClick={() => setHistoryOpen((open) => !open)} />
      <div className="main-section">
        {historyOpen && (
          <button
            className="history-overlay"
            aria-label="Close chat history"
            onClick={() => setHistoryOpen(false)}
          />
        )}
        <ChatHistory
          isOpen={historyOpen}
          onClose={() => setHistoryOpen(false)}
          width={historyWidth}
          activeChatId={activeChatId}
          setActiveChatId={setActiveChatId}
          setMessages={setMessages}
          onNewChat={refreshChats}
          onTitleUpdate={updateTitle}
        />
        <div className="resizer" onMouseDown={handleMouseDown} />
        <ChatSection
          messages={messages}
          setMessages={setMessages}
          activeChatId={activeChatId}
          setActiveChatId={setActiveChatId}
          onNewChat={refreshChats}
          onTitleUpdate={updateTitle}
        />
      </div>
    </div>
  )
}

export default Chat