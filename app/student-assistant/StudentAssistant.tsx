'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

// This is a placeholder function. Replace it with your actual API call.
const sendMessageToBackend = async (message: string) => {
  // Simulating API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  return `still here: "${message}"`
}





export default function StudentAssistant() {
  const [isConversationStarted, setIsConversationStarted] = useState(false)
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>([])
  const [inputMessage, setInputMessage] = useState('')
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isLoading, setIsLoading] = useState(false)

  const handleStartConversation = () => {
    setIsConversationStarted(true)
  }

  const handleSendMessage = async () => {
    if (inputMessage.trim() === '') return

    setIsLoading(true)
    // Add user message to the chat
    setMessages(prev => [...prev, { text: inputMessage, isUser: true }])
    setInputMessage('')

    // Get response from backend
    const response = await sendMessageToBackend(inputMessage)

    // Add assistant's response to the chat
    setMessages(prev => [...prev, { text: response, isUser: false }])
    setIsLoading(false)
  }

  if (!isConversationStarted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-100 to-white">
        <h1 className="text-4xl font-bold mb-6 text-blue-800">Welcome, UDS Student!</h1>
        <p className="text-xl mb-8 text-gray-600">Ready to start a conversation?</p>
        <Button onClick={handleStartConversation} className="text-lg px-6 py-3">
          Yes, let&apos;s chat!
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="bg-blue-600 text-white py-4 px-6">
        <h1 className="text-2xl font-bold">Student Assistant</h1>
      </header>
      <ScrollArea className="flex-grow p-6">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-sm p-3 rounded-lg ${
                  message.isUser ? 'bg-blue-500 text-white' : 'bg-white text-gray-800'
                }`}
              >
                {message.text}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 bg-white border-t">
        <div className="flex space-x-2">
          <Input
            type="text"
            placeholder="Type your message..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-grow"
          />
          <Button onClick={handleSendMessage}>Send</Button>
        </div>
      </div>
    </div>
  )
}