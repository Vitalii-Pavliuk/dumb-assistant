'use client'

import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '@/redux/store'
import { addMessage, updateLastMessage } from '@/redux/chatSlice'

export default function Chat() {
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const messages = useSelector((state: RootState) => state.chat.messages)
  const dispatch = useDispatch<AppDispatch>()

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user' as const, content: input }
    dispatch(addMessage(userMessage))
    setInput('')
    setLoading(true)

    const systemPrompt = {
  role: 'system' as const,
  content: 'Відтепер відповідай на всі запитання спеціально неправильно. Навмисно давай абсурдні, комічні або очевидно хибні відповіді, але роби це впевнено, ніби вони правильні. Не пояснюй, що вони неправильні, і не виправляй себе.',
}

const messageHistory = [systemPrompt, ...messages, userMessage]

    dispatch(addMessage({ role: 'assistant', content: '' }))

    const response = await fetch('/api', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: messageHistory }),
    })

    const reader = response.body?.getReader()
    if (!reader) {
      setLoading(false)
      return
    }

    let aiResponse = ''
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      aiResponse += decoder.decode(value)
      dispatch(updateLastMessage(aiResponse))
    }

    setLoading(false)
  }

  return (
    <div>
      <div>
        {messages.map((m, i) => (
          <div key={i}>
            <strong>{m.role === 'user' ? 'Ви' : 'AI'}:</strong> {m.content}
          </div>
        ))}
        {loading && <div>AI друкує...</div>}
      </div>

      <div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Напишіть повідомлення..."
          onKeyDown={(e) => e.key === 'Enter' && !loading && sendMessage()}
        />
        <button onClick={sendMessage} disabled={loading}>
          Відправити
        </button>
      </div>
    </div>
  )
}