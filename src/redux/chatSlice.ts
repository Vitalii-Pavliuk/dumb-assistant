import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface ChatState {
  messages: Message[]
}

const initialState: ChatState = {
  messages: [],
}

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    addMessage: (state, action: PayloadAction<Message>) => {
      state.messages.push(action.payload)
    },
    updateLastMessage: (state, action: PayloadAction<string>) => {
      const lastIndex = state.messages.length - 1
      if (lastIndex >= 0 && state.messages[lastIndex].role === 'assistant') {
        state.messages[lastIndex].content = action.payload
      }
    },
  },
})

export const { addMessage, updateLastMessage } = chatSlice.actions
export default chatSlice.reducer