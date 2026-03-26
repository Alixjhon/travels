import { stdin as input, stdout as output } from 'node:process'
import readline from 'node:readline/promises'
import { createTrip, addDestination, addActivity, getSummary, loadTrips, saveTrips, type Trip } from './index'

const rl = readline.createInterface({ input, output })
const tripStore = './trips.json'

async function main(): Promise<void> {
  const trips = loadTrips(tripStore)

  while (true) {
    console.log('\nTravel Planner CLI')
    console.log('1) List trips')
    console.log('2) Create trip')
    console.log('3) Add destination')
    console.log('4) Add activity')
    console.log('5) Show trip summary')
    console.log('6) Save and exit')
    console.log('7) Exit without save')

    const choice = await rl.question('Select option: ')

    if (choice === '1') {
      if (!trips.length) {
        console.log('No trips found')
      } else {
        trips.forEach((t, i) => console.log(`${i + 1}. ${t.name} (${t.traveler})`))
      }
      continue
    }

    if (choice === '2') {
      const name = await rl.question('Trip name: ')
      const traveler = await rl.question('Traveler: ')
      const trip = createTrip(name.trim() || 'Untitled', traveler.trim() || 'Unknown')
      trips.push(trip)
      console.log('Trip created')
      continue
    }

    if (choice === '3') {
      const idx = Number(await rl.question('Trip number: ')) - 1
      const trip = trips[idx]
      if (!trip) { console.log('Trip not found'); continue }
      const city = await rl.question('City: ')
      const country = await rl.question('Country: ')
      const startDate = await rl.question('Start date (YYYY-MM-DD): ')
      const endDate = await rl.question('End date (YYYY-MM-DD): ')
      addDestination(trip, { city: city.trim(), country: country.trim(), startDate: startDate.trim(), endDate: endDate.trim() })
      console.log('Destination added')
      continue
    }

    if (choice === '4') {
      const idx = Number(await rl.question('Trip number: ')) - 1
      const trip = trips[idx]
      if (!trip) { console.log('Trip not found'); continue }
      const city = await rl.question('Destination city: ')
      const activityName = await rl.question('Activity name: ')
      const durationHours = Number(await rl.question('Duration hours: '))
      const notes = await rl.question('Notes (optional): ')
      addActivity(trip, city.trim(), { name: activityName.trim(), durationHours: Number.isNaN(durationHours) ? 1 : durationHours, notes: notes.trim() || undefined })
      console.log('Activity added')
      continue
    }

    if (choice === '5') {
      const idx = Number(await rl.question('Trip number: ')) - 1
      const trip = trips[idx]
      if (!trip) { console.log('Trip not found'); continue }
      console.log('\n' + getSummary(trip))
      continue
    }

    if (choice === '6') {
      saveTrips(trips, tripStore)
      console.log('Saved to', tripStore)
      break
    }

    if (choice === '7') {
      break
    }

    console.log('Unknown option')
  }

  await rl.close()
}

main().catch((err) => {
  console.error('Unexpected error:', err)
  rl.close()
})