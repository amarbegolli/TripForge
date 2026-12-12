import { NextRequest, NextResponse } from "next/server"
import { auth } from "@clerk/nextjs/server"
import { prisma } from "@/lib/prisma"

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { id } = await params

  const trip = await prisma.trip.findFirst({
    where: { id, userId },
  })

  if (!trip) return NextResponse.json({ error: "Not found" }, { status: 404 })

  return NextResponse.json(trip)
}