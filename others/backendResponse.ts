interface BackendResponse {
    content: string
    tool_calls: any[]
    response_metadata: Record<string, any>
    usage_metadata: Record<string, any>
  }
  