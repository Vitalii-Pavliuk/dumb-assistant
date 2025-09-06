'use client'

import { useState } from 'react'

export default function Chat() {
  const [messages, setMessages] = useState<{ role: string; content: string }[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)

    const response = await fetch('/api', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: input }),
    })

    const reader = response.body?.getReader()
    if (!reader) return

    let aiResponse = ''
    const decoder = new TextDecoder()

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      aiResponse += decoder.decode(value)
      setMessages(prev => {
        const copy = [...prev]
        if (copy[copy.length - 1]?.role === 'assistant') {
          copy[copy.length - 1].content = aiResponse
        } else {
          copy.push({ role: 'assistant', content: aiResponse })
        }
        return copy
      })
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
                onChange={e => setInput(e.target.value)}
                placeholder="Напишіть повідомлення..."
            />
            <button
                onClick={sendMessage}
                disabled={loading}
            >
                Відправити
            </button>
        </div>
    </div>
)
}
