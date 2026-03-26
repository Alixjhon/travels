# TravelPlanner

Simple TypeScript travel planning CLI with persistence and tests.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run tests:
   ```bash
   npm test
   ```

3. Run CLI:
   ```bash
   npm run cli
   ```

## Features

- Data model:
  - `Trip`, `Destination`, `Activity`
- CRUD APIs in `index.ts`:
  - `createTrip`, `addDestination`, `addActivity`, `getSummary`
- Persistence:
  - `saveTrip`, `loadTrip`, `saveTrips`, `loadTrips`
- CLI:
  - select actions in a menu
  - list trips, create trip, add destination, add activity, show summary, save & exit

## Project files

- `index.ts` - core data and persistence logic
- `cli.ts` - CLI user interface
- `tests/index.test.ts` - unit test for business logic
- `tests/persistence.test.ts` - persistence test
- `.gitignore` - excludes node_modules, trips.json, etc

## Notes

- `trips.json` is used by default to store trips from CLI
- The project uses TypeScript with `ts-node` for execution
