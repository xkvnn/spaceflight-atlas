export type Vector = [number, number, number]
export type Sample = [time: number, x: number, y: number, z: number, speed?: number, solarSpeed?: number]
export type Point = [number, number]
export const AU = 149_597_870.7

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const mix = (a: number, b: number, ratio: number) => a + (b - a) * ratio
const vector = ([, x, y, z]: Sample): Vector => [x, y, z]

function interpolation(samples: Sample[], time: number): [Sample, Sample, number] {
  let first = 0
  let last = samples.length - 1
  if (time <= samples[first][0]) return [samples[first], samples[first], 0]
  if (time >= samples[last][0]) return [samples[last], samples[last], 0]
  while (last - first > 1) {
    const middle = Math.floor((first + last) / 2)
    if (samples[middle][0] > time) last = middle
    else first = middle
  }
  const before = samples[first]
  const after = samples[last]
  return [before, after, (time - before[0]) / (after[0] - before[0])]
}

export function position(samples: Sample[], time: number): Vector {
  const [[, x1, y1, z1], [, x2, y2, z2], ratio] = interpolation(samples, time)
  return [mix(x1, x2, ratio), mix(y1, y2, ratio), mix(z1, z2, ratio)]
}

export function speedsAt(samples: Sample[], time: number) {
  const [before, after, ratio] = interpolation(samples, time)
  const speed = (index: 4 | 5) => {
    const a = before[index]
    const b = after[index]
    return a === undefined || b === undefined ? undefined : mix(a, b, ratio)
  }
  return { center: speed(4), sun: speed(5) }
}

const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const subtract = (a: Vector, b: Vector): Vector => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const times = ([x, y, z]: Vector, factor: number): Vector => [x * factor, y * factor, z * factor]
const unit = (value: Vector): Vector => times(value, 1 / Math.hypot(...value))

export function encounterProjection(track: Sample[], time: number) {
  const periapsis = position(track, time)
  const east = unit(subtract(position(track, time + 300), position(track, time - 300)))
  const north = unit(subtract(periapsis, times(east, dot(east, periapsis))))
  return (point: Vector): Point => [dot(point, east), dot(point, north)]
}

export function missionProjection(edgeOn: boolean, azimuth: number) {
  const cosine = Math.cos(azimuth)
  const sine = Math.sin(azimuth)
  return ([x, y, z]: Vector): Point => {
    const east = x * cosine - y * sine
    const north = x * sine + y * cosine
    return [east, edgeOn ? z : north]
  }
}

export function pathBetween(samples: Sample[], start: number, end: number) {
  return [position(samples, start), ...samples.filter(([time]) => time > start && time < end).map(vector), position(samples, end)]
}
