import { GoogleGenAI } from '@google/genai'

// Initialize the API outside the function so it's reused across invocations
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

export interface SnippetAnalysis {
  title: string
  description: string
  language: string
  tags: string[]
}

export async function analyzeSnippet(
  code: string
): Promise<SnippetAnalysis | null> {
  try {
    const prompt = `You are a senior developer analyzing a code snippet. 
Please analyze the following code and return a JSON object with strictly these keys:
- 'title': a short, descriptive title (string)
- 'description': a 1-2 sentence explanation of what the code does (string)
- 'language': the primary programming language (string)
- 'tags': an array of 3-5 relevant string tags (array of strings)

Do NOT wrap the response in markdown blocks or backticks. Return ONLY raw valid JSON text.

Code snippet:
${code}`

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    })

    const text = response.text
    if (!text) {
      throw new Error('Gemini API returned an empty response.')
    }

    // Safely parse the JSON response
    const analysis: SnippetAnalysis = JSON.parse(text)
    return analysis
  } catch (error) {
    console.error('Failed to analyze snippet using Gemini API:', error)
    return null
  }
}
