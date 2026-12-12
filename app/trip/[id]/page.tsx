"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"

type Trip = {
  id: string
  destination: string
  startDate: string
  endDate: string
  interests: string
  itinerary: string
  status: string
}

export default function TripPage() {
  const { id } = useParams()
  const [trip, setTrip] = useState<Trip | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/trips/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTrip(data)
        setLoading(false)
      })
  }, [id])

  if (loading) return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
      <p className="text-gray-400">Loading trip...</p>
    </main>
  )

  if (!trip) return (
    <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
      <p className="text-gray-400">Trip not found.</p>
    </main>
  )

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-3xl mx-auto px-6 py-12">

        <Link href="/dashboard" className="text-gray-400 hover:text-white text-sm mb-8 inline-block">
          ← Back to My Trips
        </Link>

        <h1 className="text-4xl font-bold text-white mt-4">✈️ {trip.destination}</h1>
        <p className="text-gray-400 mt-2">📅 {trip.startDate} → {trip.endDate}</p>
        {trip.interests && <p className="text-gray-400 mt-1">🎯 {trip.interests}</p>}

        {trip.itinerary ? (
          <div className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-2xl font-bold text-orange-400 mb-4">AI Itinerary ✨</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
              {trip.itinerary}
            </div>
          </div>
        ) : (
          <div className="mt-10 bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center">
            <p className="text-gray-400">No itinerary yet for this trip.</p>
            <Link href="/new-trip">
              <button className="mt-4 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl font-semibold transition-colors">
                Generate with AI ✨
              </button>
            </Link>
          </div>
        )}

      </div>
    </main>
  )
}