
const url = process.env.NEXT_PUBLIC_BACKEND_URL


export const sendMessageToBackend = async (message: string): Promise<string> => {
    try {
      const response = await fetch(`${url}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ "message" : message }),
      })
      if (!response.ok) {
        throw new Error(`Server error: ${response.statusText}`)
      }

      const data : BackendResponse  = (await response.json()).response
      console.log(data.content)
      return data.content
    } catch (error) {
      console.error('Error communicating with backend:', error)
      return 'Sorry, there was an error processing your request.'
    }
  }