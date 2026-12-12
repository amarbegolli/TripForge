import { NextRequest, NextResponse } from "next/server"
import Groq from "groq-sdk"

export const maxDuration = 30

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY is missing on the server" },
        { status: 500 }
      )
    }

    const groq = new Groq({ apiKey })
    const { destination, startDate, endDate, interests } = await req.json()

    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [
        {
          role: "user",
          content: `Create a detailed travel itinerary for a trip to ${destination}.
Travel dates: ${startDate} to ${endDate}.
Traveler interests: ${interests}.

Format the response as a day-by-day plan with:
- Morning activity
- Lunch recommendation
- Afternoon activity
- Dinner recommendation
- Evening suggestion

Make it specific, fun and practical. Use emojis to make it engaging.`,
        },
      ],
    })

    const itinerary = completion.choices[0]?.message?.content ?? ""
    return NextResponse.json({ itinerary })
  } catch (err) {
    console.error("Groq error:", err)
    if (err instanceof Groq.APIError) {
      return NextResponse.json(
        { error: err.message },
        { status: err.status ?? 500 }
      )
    }
    const message = err instanceof Error ? err.message : "Unknown error"
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
