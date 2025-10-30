export function parseJSON(input: string): any {
  if (!input.trim()) {
    throw new Error("JSON input cannot be empty")
  }

  try {
    const parsed = JSON.parse(input)
    return parsed
  } catch (error) {
    if (error instanceof SyntaxError) {
      const match = error.message.match(/position (\d+)/)
      const position = match ? match[1] : "unknown"
      throw new Error(`Invalid JSON at position ${position}: ${error.message}`)
    }
    throw new Error("Invalid JSON format")
  }
}
