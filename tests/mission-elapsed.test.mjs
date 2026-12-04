import assert from 'node:assert/strict'
import { test } from 'node:test'
import { catalog } from '../src/catalog.mjs'
import { missionElapsed } from '../src/mission-elapsed.ts'

test('milestone elapsed time counts whole days from the launch instant', () => {
  const { milestones } = catalog['voyager-2']
  const launch = milestones.find(({ id }) => id === 'launch').time
  const neptune = milestones.find(({ id }) => id === 'neptune').time
  assert.deepEqual(missionElapsed(launch, launch), { years: 0, months: 0, days: 0 })
  assert.deepEqual(missionElapsed(launch, neptune), { years: 12, months: 0, days: 4 })
})

test('calendar duration clamps an anniversary to the last day of a shorter month', () => {
  const launch = Date.parse('2024-01-31T14:00:00Z') / 1000
  const beforeAnniversary = Date.parse('2024-02-29T13:59:59Z') / 1000
  assert.deepEqual(missionElapsed(launch, beforeAnniversary), { years: 0, months: 0, days: 28 })
  assert.deepEqual(missionElapsed(launch, beforeAnniversary + 1), { years: 0, months: 1, days: 0 })
})
