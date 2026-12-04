import assert from 'node:assert/strict'
import { mkdir, writeFile, rename } from 'node:fs/promises'
import { bodies, catalog } from '../src/catalog.mjs'

const output = new URL('../public/data/', import.meta.url)
await mkdir(output, { recursive: true })
const calendar = (seconds) => new Date(seconds * 1000).toISOString().slice(0, 19).replace('T', ' ')

async function vectors(target, center, start, end, intervals) {
  const params = new URLSearchParams({ format: 'text' })
  const fields = {
    COMMAND: target, CENTER: `500@${center}`, OBJ_DATA: 'YES', MAKE_EPHEM: 'YES', EPHEM_TYPE: 'VECTORS',
    REF_PLANE: 'ECLIPTIC', REF_SYSTEM: 'ICRF', OUT_UNITS: 'KM-S', TIME_TYPE: 'UT', VEC_CORR: 'NONE',
    VEC_TABLE: '2', CSV_FORMAT: 'YES', START_TIME: calendar(start), STOP_TIME: calendar(end), STEP_SIZE: intervals,
  }
  for (const [key, value] of Object.entries(fields)) params.set(key, `'${value}'`)
  const url = `https://ssd.jpl.nasa.gov/api/horizons.api?${params}`
  console.log(`${target} relative to ${center} | ${calendar(start)} → ${calendar(end)}`)
  const response = await fetch(url, { signal: AbortSignal.timeout(45_000) })
  assert(response.ok, `Horizons HTTP ${response.status}`)
  const text = await response.text()
  const table = text.match(/\$\$SOE\s+([\s\S]+?)\s+\$\$EOE/)
  assert(table, `Missing vector table for ${target} relative to ${center}: ${text.slice(-2400)}`)
  const rows = table[1].trim().split(/\r?\n/).map((line) => {
    const [jd, , ...cells] = line.split(',')
    return [Math.round((Number(jd) - 2440587.5) * 86400), ...cells.slice(0, 6).map((cell) => Number(cell))]
  })
  assert.equal(rows.length, intervals + 1)
  assert(rows.every((row, index) => row.length === 7 && row.every(Number.isFinite) && (!index || row[0] > rows[index - 1][0])))
  assert(Math.abs(rows[0][0] - start) <= 1 && Math.abs(rows.at(-1)[0] - end) <= 1)
  const source = text.match(/Target body name:[^\r\n]+/)?.[0].trim() ?? ''
  return { rows, source }
}

const positionSample = ([time, x, y, z]) => [time, Math.round(x), Math.round(y), Math.round(z)]
const speedSample = ([, , , , vx, vy, vz]) => Math.round(Math.hypot(vx, vy, vz) * 1000) / 1000
const spacecraftSamples = (rows) => rows.map((row) => [...positionSample(row), speedSample(row)])

for (const [slug, mission] of Object.entries(catalog)) {
  if (process.argv[2] && process.argv[2] !== slug) continue
  const { code, start, end, stepDays, trajectoryStart = start } = mission
  const steps = Math.ceil((end - start) / (86400 * stepDays))
  const overview = await vectors(code, 10, trajectoryStart, end, steps)
  const planets = {}
  for (const id of mission.bodies) {
    const planet = await vectors(bodies[id].code, 10, start, end, steps)
    planets[id] = planet.rows.map(positionSample)
  }
  const encounters = {}
  for (const { id, body, hours, time, compareVelocity } of mission.milestones) {
    if (!hours) continue
    const center = bodies[body].code
    const from = time - hours * 3600
    const to = time + hours * 3600
    const intervals = Math.ceil(hours * (compareVelocity ? 120 : 24))
    const close = await vectors(code, center, from, to, intervals)
    const minDistance = Math.min(...close.rows.map((row) => Math.hypot(...row.slice(1, 4))))
    assert(minDistance > bodies[body].radius, `${slug} ${id}: track intersects nominal surface`)
    const solar = await vectors(code, 10, from, to, intervals)
    const track = spacecraftSamples(close.rows).map((sample, index) => {
      const solarRow = solar.rows[index]
      assert.equal(sample[0], solarRow[0], `${slug} ${id}: speed samples must use the same clock`)
      return [...sample, speedSample(solarRow)]
    })
    const encounter = { body, track }
    if (compareVelocity) {
      const heliocentric = await vectors(code, 10, time - 6 * 3600, time + 6 * 3600, 2)
      encounter.velocity = [heliocentric.rows[0].slice(4), heliocentric.rows.at(-1).slice(4)]
    }
    encounters[id] = encounter
  }
  const data = { source: overview.source, fetched: new Date().toISOString(), center: 'Sun', frame: 'Ecliptic J2000', units: 'km', speedUnits: 'km/s', timescale: 'UTC', track: spacecraftSamples(overview.rows), planets, encounters }
  const temporary = new URL(`${slug}.json.tmp`, output)
  await writeFile(temporary, `${JSON.stringify(data)}\n`)
  await rename(temporary, new URL(`${slug}.json`, output))
}
