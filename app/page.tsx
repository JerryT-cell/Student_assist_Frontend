import { redirect } from 'next/navigation'

export default function StudentAssistantIndex() {
  // Redirect to the welcome page
  redirect('/student-assistant/welcome')
}