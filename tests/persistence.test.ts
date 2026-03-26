import fs from 'fs'
import path from 'path'
import assert from 'assert'
import { createTrip, addDestination, addActivity, saveTrip, loadTrip, saveTrips, loadTrips, type Trip } from '../index'

function run() {
  const fixture = path.resolve('tests', 'test-trip.json')
  const fixtureList = path.resolve('tests', 'test-trips.json')

  try {
    const trip: Trip = createTrip('Persist Trip', 'Tester')
    addDestination(trip, { city: 'Osaka', country: 'Japan', startDate: '2026-05-01', endDate: '2026-05-05' })
    addActivity(trip, 'Osaka', { name: 'Tempura', durationHours: 1 })

    saveTrip(trip, fixture)
    const loaded = loadTrip(fixture)
    assert.strictEqual(loaded.name, trip.name)
    assert.strictEqual(loaded.destinations.length, 1)

    saveTrips([trip], fixtureList)
    const loadedList = loadTrips(fixtureList)
    assert.strictEqual(loadedList.length, 1)

    console.log('PASS: tests/persistence.test.ts')
  } finally {
    if (fs.existsSync(fixture)) fs.unlinkSync(fixture)
    if (fs.existsSync(fixtureList)) fs.unlinkSync(fixtureList)
  }
}

run()
