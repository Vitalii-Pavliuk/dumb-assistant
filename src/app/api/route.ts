import { NextRequest, NextResponse } from 'next/server'
import ollama from 'ollama'

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json()

    if (!messages || messages.length === 0) {
      return NextResponse.json({ error: 'Повідомлення відсутні' }, { status: 400 })
    }

    const response = await ollama.chat({
      model: 'mistral',
      messages: messages,
      stream: true,
    })

    const encoder = new TextEncoder()
    const stream = new ReadableStream({
      async pull(controller) {
        for await (const part of response) {
          const text = part.message?.content || ''
          controller.enqueue(encoder.encode(text))
        }
        controller.close()
      },
    })

    return new NextResponse(stream)
  } catch (error) {
    console.error('❌ Помилка:', error)
    return NextResponse.json({ error: 'Помилка при виклику' }, { status: 500 })
  }
}