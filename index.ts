/**
 * TravelPlanner index.ts
 * Minimal travel planning data model + CLI demo
 */

type Activity = {
  name: string
  durationHours: number
  notes?: string
}

type Destination = {
  city: string
  country: string
  startDate: string
  endDate: string
  activities: Activity[]
}

type Trip = {
  name: string
  traveler: string
  destinations: Destination[]
  createdAt: string
}

function createTrip(name: string, traveler: string): Trip {
  return {
    name,
    traveler,
    destinations: [],
    createdAt: new Date().toISOString(),
  }
}

function addDestination(trip: Trip, destination: Omit<Destination, 'activities'>): void {
  trip.destinations.push({ ...destination, activities: [] })
}

function addActivity(trip: Trip, city: string, activity: Activity): void {
  const destination = trip.destinations.find((d) => d.city.toLowerCase() === city.toLowerCase())
  if (!destination) throw new Error(`Destination not found: ${city}`)
  destination.activities.push(activity)
}

function getSummary(trip: Trip): string {
  const lines = [`Trip: ${trip.name}`, `Traveler: ${trip.traveler}`, `Created: ${trip.createdAt}`, `Destinations: ${trip.destinations.length}`]
  for (const d of trip.destinations) {
    lines.push(`- ${d.city}, ${d.country} (${d.startDate} to ${d.endDate}) - ${d.activities.length} activities`)
    for (const a of d.activities) {
      lines.push(`  * ${a.name} (${a.durationHours}h)${a.notes ? `: ${a.notes}` : ''}`)
    }
  }
  return lines.join('\n')
}

import fs from 'fs'

function saveTrip(trip: Trip, filePath: string): void {
  const data = JSON.stringify(trip, null, 2)
  fs.writeFileSync(filePath, data, { encoding: 'utf-8' })
}

function loadTrip(filePath: string): Trip {
  const raw = fs.readFileSync(filePath, { encoding: 'utf-8' })
  const data = JSON.parse(raw) as Trip
  if (!data || typeof data !== 'object' || !Array.isArray(data.destinations)) {
    throw new Error(`Invalid trip data in file ${filePath}`)
  }
  return data
}

function saveTrips(trips: Trip[], filePath: string): void {
  const data = JSON.stringify(trips, null, 2)
  fs.writeFileSync(filePath, data, { encoding: 'utf-8' })
}

function loadTrips(filePath: string): Trip[] {
  if (!fs.existsSync(filePath)) return []
  const raw = fs.readFileSync(filePath, { encoding: 'utf-8' })
  const data = JSON.parse(raw) as Trip[]
  if (!Array.isArray(data)) {
    throw new Error(`Invalid trips data in file ${filePath}`)
  }
  return data
}

export { type Activity, type Destination, type Trip, createTrip, addDestination, addActivity, getSummary, saveTrip, loadTrip, saveTrips, loadTrips }

if (process.argv.includes('--demo')) {
  const trip = createTrip('Europe Spring 2026', 'Christine')
  addDestination(trip, { city: 'Paris', country: 'France', startDate: '2026-04-10', endDate: '2026-04-14' })
  addActivity(trip, 'Paris', { name: 'Eiffel Tower visit', durationHours: 2, notes: 'Book tickets in advance' })
  addActivity(trip, 'Paris', { name: 'Louvre', durationHours: 4 })
  addDestination(trip, { city: 'Rome', country: 'Italy', startDate: '2026-04-15', endDate: '2026-04-19' })
  addActivity(trip, 'Rome', { name: 'Colosseum tour', durationHours: 3, notes: 'Guided audio available' })

  console.log(getSummary(trip))
}
