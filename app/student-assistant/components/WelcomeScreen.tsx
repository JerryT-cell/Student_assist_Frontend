// app/student-assistant/components/WelcomeScreen.tsx

'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'

export default function WelcomeScreen() {
  const router = useRouter()

  const handleStartConversation = () => {
    router.push('/student-assistant/chat')
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-100 to-white">
      <img src="/images/uni_icon.jpg" alt="UDS Logo" className="mb-4" width={200} height={200} />
      <h1 className="text-4xl font-bold mb-6 text-blue-800">Welcome, UDS Student!</h1>
      <p className="text-xl mb-8 text-gray-600">Ready to start a conversation?</p>
      <Button onClick={handleStartConversation} className="text-lg px-6 py-3">
      Yes, let's chat!
      </Button>
    </div>
  )
}