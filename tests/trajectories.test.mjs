import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { bodies, catalog } from '../src/catalog.mjs'
import { content, locales } from '../src/content.ts'
import { encounterProjection, missionProjection, pathBetween, position, speedsAt } from '../src/orbits.ts'

const load = (slug) => JSON.parse(readFileSync(new URL(`../public/data/${slug}.json`, import.meta.url), 'utf8'))

test('trajectory interpolation uses elapsed time and preserves segment endpoints', () => {
  const samples = [[0, 2, 4, 6], [10, 4, 8, 10], [40, 10, 2, 4]]
  assert.deepEqual(position(samples, 20), [6, 6, 8])
  assert.deepEqual(pathBetween(samples, 5, 20), [[3, 6, 8], [4, 8, 10], [6, 6, 8]])
  assert.deepEqual(position(samples, 45), [10, 2, 4])
})

test('the tilted view shares the horizontal axis with Overview and shows signed ecliptic height', () => {
  const overview = missionProjection(false, 0.3)
  const tilted = missionProjection(true, 0.3)
  assert.equal(tilted([5, 8, 0])[1], 0)
  assert.deepEqual(tilted([5, 8, 3]), [overview([5, 8, 3])[0], 3])
  assert.deepEqual(tilted([5, 8, -2]), [overview([5, 8, -2])[0], -2])
})

test('both speeds share the same clock and older samples can omit a speed', () => {
  const samples = [[5, 10, 0, 0, 15, 31], [15, 20, 0, 0, 20, 36], [45, 30, 0, 0, 8, 33]]
  assert.deepEqual(speedsAt(samples, 30), { center: 14, sun: 34.5 })
  assert.deepEqual(speedsAt(samples, 0), { center: 15, sun: 31 })
  assert.deepEqual(speedsAt(samples, 45), { center: 8, sun: 33 })
  assert.deepEqual(speedsAt([[0, 10, 0, 0, 7], [10, 20, 0, 0, 9]], 5), { center: 8, sun: undefined })
})

for (const [slug, mission] of Object.entries(catalog)) {
  test(`${mission.name}: timeline milestones are ordered and within the mission dates`, () => {
    assert.equal(mission.milestones.filter((event) => event.id === 'launch').length, 1)
    const times = mission.milestones.map((event) => event.time)
    assert.deepEqual(times, times.toSorted((a, b) => a - b))
    assert(times.every((time) => time >= mission.start && time <= mission.end))
  })

  test(`${mission.name}: spacecraft and planetary data span the timeline and all encounters`, () => {
    const data = load(slug)
    assert.equal(data.track[0][0], mission.trajectoryStart ?? mission.start)
    assert(mission.bodies.every((body) => data.planets[body][0][0] === mission.start))
    for (const track of [data.track, ...mission.bodies.map((body) => data.planets[body])]) {
      assert.equal(track.at(-1)[0], mission.end)
      assert(track.every((row, i) => row.every(Number.isFinite) && (!i || row[0] > track[i - 1][0])))
    }
    assert(data.track.every((row) => row.length === 5 && row[4] > 0))
    assert(mission.bodies.every((body) => data.planets[body].every((row) => row.length === 4)))
    for (const event of mission.milestones.filter((event) => event.hours)) {
      const { track } = data.encounters[event.id]
      assert.equal(track[0][0], event.time - event.hours * 3600)
      assert.equal(track.at(-1)[0], event.time + event.hours * 3600)
      const project = encounterProjection(track, event.time)
      assert(track.every(([, x, y, z]) => project([x, y, z]).every(Number.isFinite)))
      assert(track.every((row) => row.length === 6 && row.slice(4).every((speed) => Number.isFinite(speed) && speed > 0)))
      assert(Math.hypot(...position(track, event.time)) > bodies[event.body].radius)
    }
  })
}

test('New Horizons opens at Pluto and shows only the four requested milestones in both languages', () => {
  const mission = catalog['new-horizons']
  const ids = ['launch', 'jupiter', 'pluto', 'arrokoth']
  assert.deepEqual(mission.milestones.map(({ id }) => id), ids)
  assert.equal(mission.initial, 'pluto')
  assert.equal(mission.initialView, 'flyby')
  assert(mission.milestones[0].time < mission.trajectoryStart)
  assert(mission.milestones[1].time < mission.approximateUntil && mission.approximateUntil < mission.milestones[2].time)
  assert(load('new-horizons').encounters[mission.initial])
  for (const locale of locales) {
    assert.deepEqual(Object.keys(content[locale]['new-horizons'].events), ids)
  }
})

test('Clipper slows relative to the Sun at Mars and speeds up at Earth', () => {
  const { encounters } = load('europa-clipper')
  const change = (id) => Math.hypot(...encounters[id].velocity[1]) - Math.hypot(...encounters[id].velocity[0])
  assert(change('mars') < 0)
  assert(change('earth') > 0)
})

test('Cassini shows the cruise through Saturn orbit insertion with four gravity-assist views', () => {
  const slug = 'cassini-huygens'
  const mission = catalog[slug]
  const ids = ['launch', 'venus-1', 'venus-2', 'earth', 'jupiter', 'saturn']
  assert.deepEqual(mission.milestones.map(({ id }) => id), ids)
  assert.equal(mission.milestones[0].time, mission.start)
  assert(mission.trajectoryStart > mission.start)
  assert.equal(mission.milestones.at(-1).time, mission.end)
  const { encounters } = load(slug)
  assert.deepEqual(Object.keys(encounters), ids.slice(1, -1))
  for (const [id, body] of Object.entries({ 'venus-1': 'venus', 'venus-2': 'venus', earth: 'earth', jupiter: 'jupiter' })) {
    assert.equal(encounters[id].body, body)
    assert.equal(encounters[id].velocity.length, 2)
  }
  for (const locale of locales) {
    assert.deepEqual(Object.keys(content[locale][slug].events), ids)
  }
})
