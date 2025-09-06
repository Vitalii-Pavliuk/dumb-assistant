import { NextRequest, NextResponse } from 'next/server'
import ollama from 'ollama'

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json()

    const response = await ollama.chat({
      model: 'mistral',
      messages: [{ role: 'user', content: message }],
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
