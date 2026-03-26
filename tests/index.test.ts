import assert from 'assert'
import { createTrip, addDestination, addActivity, getSummary, type Trip } from '../index'

function run() {
  const trip: Trip = createTrip('Test Trip', 'Tester')
  addDestination(trip, { city: 'Tokyo', country: 'Japan', startDate: '2026-05-01', endDate: '2026-05-07' })
  addActivity(trip, 'Tokyo', { name: 'Sushi dinner', durationHours: 2, notes: 'Do not miss Tsukiji' })

  assert.strictEqual(trip.name, 'Test Trip')
  assert.strictEqual(trip.traveler, 'Tester')
  assert.strictEqual(trip.destinations.length, 1)
  const firstDestination = trip.destinations[0]
  assert.ok(firstDestination)
  assert.strictEqual(firstDestination.activities.length, 1)
  assert.match(getSummary(trip), /Tokyo, Japan \(2026-05-01 to 2026-05-07\)/)
  assert.match(getSummary(trip), /Sushi dinner \(2h\)/)

  console.log('PASS: tests/index.test.ts')
}

run()
