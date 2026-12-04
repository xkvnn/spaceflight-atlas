import { bodies, catalog } from './catalog.mjs'
import { bodyPortrait, hasRings, portraitBottom } from './body-portraits'
import { AU, clamp, encounterProjection, missionProjection, pathBetween, position, speedsAt, type Point, type Sample, type Vector } from './orbits'
import type { Locale, ui } from './content'

type Body = keyof typeof bodies
type View = 'overview' | 'tilted' | 'flyby'
type Milestone = { id: string; time: number; body: Body; hours: number }
type Mission = { name: string; start: number; end: number; initial: string; bodies: Body[]; milestones: Milestone[]; initialView?: View; tilted?: boolean; azimuth?: number; forecast?: number; approximateUntil?: number }
type Encounter = { body: Body; track: Sample[]; velocity?: [Vector, Vector] }
type Data = { track: Sample[]; planets: Record<Body, Sample[]>; encounters: Record<string, Encounter> }
type Settings = { locale: Locale; slug: keyof typeof catalog; words: (typeof ui)[Locale]; mission: Mission; events: Record<string, string> }
type SpeedReading = { value: string; reference: string }

const pick = <T extends HTMLElement | SVGElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!
const all = <T extends HTMLElement>(selector: string) => Array.from(document.querySelectorAll<T>(selector))
const { locale, slug, words, mission, events } = JSON.parse(pick('#settings').textContent!) as Settings
const milestones = mission.milestones
const host = pick('#chart-host')
const map = pick<SVGSVGElement>('#trajectory-map')
const fixed = pick<SVGGElement>('#map-static')
const moving = pick<SVGGElement>('#map-dynamic')
const timeline = pick('.timeline')
const scrub = pick<HTMLInputElement>('#scrub')
const timelineMarkers = pick('#timeline-markers')
const timelineHint = pick('#timeline-hint')
const play = pick<HTMLButtonElement>('#play')
const clock = pick<HTMLOutputElement>('#clock')
const speedToggle = pick<HTMLInputElement>('#show-speed')
const speedReading = pick<HTMLOutputElement>('#speed-reading')
const speedComparisons = all<HTMLElement>('[data-speed]')
const viewButtons = all<HTMLButtonElement>('[data-view]')
const eventButtons = all<HTMLButtonElement>('[data-event]')
const timelineButtons = eventButtons.filter((button) => timelineMarkers.contains(button))
const detailButtons = all<HTMLButtonElement>('[data-open-flyby]')
const stories = all<HTMLElement>('[data-story]')
const localeLinks = all<HTMLAnchorElement>('[data-lang]')
const speedPreference = 'flightpath.showSpeed'

const params = new URLSearchParams(location.search)
let selected = milestones.find(({ id }) => id === params.get('event')) ?? milestones.find(({ id }) => id === mission.initial)!
const requestedView = params.get('view') ?? (params.has('event') ? 'overview' : mission.initialView)
let view: View = (requestedView === 'tilted' && mission.tilted) || (requestedView === 'flyby' && selected.hours > 0) ? requestedView : 'overview'
let time = params.get('t') && Number.isFinite(Number(params.get('t'))) ? Number(params.get('t')) : selected.time
let data: Data
let frame: number | undefined
let lastTimelineHover: HTMLButtonElement | undefined
let renderPositions = () => {}
let renderedStory: string | undefined

const date = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' })
const dateTime = new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC', hourCycle: 'h23' })
const hour = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', timeZone: 'UTC', hourCycle: 'h23' })
const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 })

const range = (): [number, number] => view === 'flyby'
  ? [selected.time - selected.hours * 3600, selected.time + selected.hours * 3600]
  : [mission.start, mission.end]

const flybyPortraitOffset = (body: Body) => body === 'venus' || body === 'mars' || body === 'neptune' ? 7 : 0

function updateLinks() {
  const state = new URLSearchParams({ event: selected.id, view, t: String(Math.round(time)) })
  history.replaceState(null, '', `${location.pathname}?${state}${location.hash}`)
  for (const link of localeLinks) link.search = state.toString()
}

function updateStory() {
  if (renderedStory === selected.id) return
  renderedStory = selected.id
  for (const story of stories) story.hidden = story.dataset.story !== selected.id
  for (const button of eventButtons) {
    if (button.dataset.event === selected.id) button.setAttribute('aria-current', 'step')
    else button.removeAttribute('aria-current')
  }
}

function readout() {
  const [start, end] = range()
  const formatter = view === 'flyby' ? dateTime : date
  scrub.value = String(Math.round((time - start) / (end - start) * Number(scrub.max)))
  clock.value = formatter.format(time * 1000)
  scrub.setAttribute('aria-valuetext', `${clock.value} UTC`)
  renderPositions()
}

function layoutTimelineMarkers() {
  if (timelineMarkers.hidden) return
  const rowEnds: number[] = []
  const targets = timelineButtons.map((button) => button.getBoundingClientRect())
  for (const [index, { left, right }] of targets.entries()) {
    const availableRow = rowEnds.findIndex((end) => end <= left)
    const row = availableRow === -1 ? rowEnds.length : availableRow
    rowEnds[row] = right
    timelineButtons[index].parentElement!.style.setProperty('--row', String(row))
  }
  timelineMarkers.style.setProperty('--rows', String(rowEnds.length))
}

function showTimelineHint(button?: HTMLButtonElement) {
  timelineHint.hidden = !button
  timelineHint.textContent = button?.getAttribute('aria-label') ?? ''
}

function changeView(next: View) {
  if (next === 'flyby' && !data.encounters[selected.id]) return
  pause()
  view = next
  timelineMarkers.hidden = view === 'flyby'
  if (timelineMarkers.hidden) {
    lastTimelineHover = undefined
    showTimelineHint()
  }
  layoutTimelineMarkers()
  const [start, end] = range()
  time = clamp(time, start, end)
  for (const button of viewButtons) {
    button.disabled = button.dataset.view === 'flyby' && !data.encounters[selected.id]
    button.setAttribute('aria-pressed', String(button.dataset.view === view))
  }
  const formatter = view === 'flyby' ? hour : date
  pick('#range-start').textContent = formatter.format(start * 1000)
  pick('#range-end').textContent = formatter.format(end * 1000)
  pick('#center-label').textContent = view === 'flyby' ? `${words.centered} · ${words[selected.body]}` : words.sunCenter
  const caption = [view === 'flyby' ? words.closeNote : view === 'tilted' ? words.tiltedNote : words.mapNote]
  if (view === 'flyby') {
    if (hasRings(selected.body)) caption.push(words.ringNote)
    if (flybyPortraitOffset(selected.body)) caption.push(words.offsetPortraitNote)
  }
  pick('#chart-caption').textContent = caption.join(' ')
  for (const button of detailButtons) button.textContent = view === 'flyby' ? words.return : words.detail
  updateStory()
  drawMap()
  readout()
  updateLinks()
}

function focusEvent(id: string, nextView: View = 'flyby') {
  const next = milestones.find((marker) => marker.id === id)
  if (!next) return
  selected = next
  time = selected.time
  changeView(nextView === 'flyby' && !selected.hours ? 'overview' : nextView)
}

function pause() {
  if (frame !== undefined) cancelAnimationFrame(frame)
  frame = undefined
  play.removeAttribute('data-playing')
  play.setAttribute('aria-label', words.play)
  play.title = words.play
}

function togglePlayback() {
  if (frame !== undefined) {
    pause()
    updateLinks()
    return
  }
  const [start, end] = range()
  if (time >= end) time = start
  const origin = time
  const started = performance.now()
  play.dataset.playing = ''
  play.setAttribute('aria-label', words.pause)
  play.title = words.pause
  const tick = (now: number) => {
    time = Math.min(end, origin + (now - started) / 22_000 * (end - start))
    readout()
    if (time < end) frame = requestAnimationFrame(tick)
    else {
      pause()
      updateLinks()
    }
  }
  frame = requestAnimationFrame(tick)
}

const round = (value: number) => value.toFixed(2)
const coordinates = ([x, y]: Point) => `${round(x)} ${round(y)}`
const circle = ([x, y]: Point, radius: number, attributes: string) => `<circle cx="${round(x)}" cy="${round(y)}" r="${round(radius)}" ${attributes}/>`
const label = ([x, y]: Point, value: string, classes: string) => `<text x="${round(x)}" y="${round(y)}" class="${classes}">${value}</text>`
const path = (points: Point[], classes: string, color?: string) => `<path d="M${points.map(coordinates).join(' L')}" class="${classes}"${color ? ` stroke="${color}"` : ''}/>`

function speedBadge(mark: Point, width: number, height: number, readings: SpeedReading[], legendBottom?: number) {
  const boxWidth = Math.max(...readings.map(({ value, reference }) => Math.max(value.length * 8, reference.length * 7))) + 16
  const rowHeight = 34
  const boxHeight = 4 + rowHeight * readings.length
  const toRight = mark[0] + 14 + boxWidth <= width - 8
  const x = clamp(toRight ? mark[0] + 14 : mark[0] - 14 - boxWidth, 8, width - boxWidth - 8)
  const preferredY = legendBottom !== undefined || mark[1] >= boxHeight + 30 ? mark[1] - boxHeight - 24 : mark[1] + 27
  const y = clamp(preferredY, legendBottom ?? 8, height - boxHeight - 8)
  const edge = clamp(mark[0], x, x + boxWidth)
  const leader = path([mark, [edge, mark[1] > y ? y + boxHeight : y]], 'map-speed-line')
  const box = `<rect x="${round(x)}" y="${round(y)}" width="${boxWidth}" height="${boxHeight}" rx="5" class="map-speed-box"/>`
  const rows = readings.map(({ value, reference }, index) => {
    const top = y + rowHeight * index
    return label([x + 8, top + 15], value, 'map-speed-value') + label([x + 8, top + 30], reference, 'map-speed-reference')
  })
  return `<g id="map-speed">${leader}${box}${rows.join('')}</g>`
}

function drawMap() {
  const width = host.clientWidth
  const height = host.clientHeight
  if (!width || !height) return
  map.setAttribute('viewBox', `0 0 ${width} ${height}`)
  const encounter = view === 'flyby' ? data.encounters[selected.id] : undefined
  const focused = selected
  const track = encounter?.track ?? data.track
  const trackStart = track[0][0]
  const reference = encounter ? `${words.relativeTo} ${words[encounter.body]}` : words.relativeToSun
  const tilted = view === 'tilted'
  const azimuth = mission.azimuth ?? 0
  const project = encounter ? encounterProjection(track, selected.time) : missionProjection(tilted, azimuth)
  const projectSample = ([, x, y, z]: Sample) => project([x, y, z])
  const planetaryOrbits = encounter ? [] : mission.bodies.map((id) => ({
    id, points: data.planets[id].map(projectSample),
  }))
  const projected = [...track.map(projectSample), ...planetaryOrbits.flatMap(({ points }) => points)]
  if (!encounter) {
    const otherView = missionProjection(!tilted, azimuth)
    const sampleTracks = [track, ...planetaryOrbits.map(({ id }) => data.planets[id])]
    for (const samples of sampleTracks) {
      for (const [, x, y, z] of samples) projected.push(otherView([x, y, z]))
    }
  }
  const xs = projected.map(([x]) => x)
  const ys = projected.map(([, y]) => y)
  const closeRadius = encounter ? bodies[encounter.body].radius : 0
  const ringed = encounter !== undefined && hasRings(encounter.body)
  const minX = Math.min(-closeRadius, ...xs)
  const maxX = Math.max(closeRadius, ...xs)
  const minY = Math.min(-closeRadius, ...ys)
  const maxY = Math.max(closeRadius, ...ys)
  const padding = width < 440 ? 71 : 120
  const scale = Math.min((width - padding) / (maxX - minX), (height - 115) / (maxY - minY))
  const radius = closeRadius * scale
  const center: Point = [width / 2 - (minX + maxX) / 2 * scale, height / 2 + (minY + maxY) / 2 * scale]
  const toScreen = ([x, y]: Point): Point => [center[0] + x * scale, center[1] - y * scale]
  const screen = (point: Vector): Point => toScreen(project(point))

  const horizontal = tilted ? '' : `M0 ${round(center[1])}h${width} `
  const grid = [
    `<path class="map-grid" d="${horizontal}M${round(center[0])} 0v${height}" stroke-dasharray="2 6"/>`,
    ...Array.from({ length: Math.floor(width * height / 7300) }, (_, index) => {
      const x = ((index * 263 + 47) % 1003) / 1003 * width
      const y = ((index * 439 + 17) % 997) / 997 * height
      return circle([x, y], index % 7 === 0 ? 1.15 : 0.65, `fill="#c5d9fc" opacity="${index % 7 === 0 ? .37 : .23}"`)
    }),
  ]

  let guides: string[]
  if (encounter) {
    const portraitCenter: Point = [center[0], center[1] + flybyPortraitOffset(encounter.body)]
    const nameY = portraitCenter[1] + portraitBottom(encounter.body, radius) + 16
    guides = [
      `<g transform="translate(${coordinates(portraitCenter)})">${bodyPortrait(encounter.body, radius)}</g>`,
      `<g text-anchor="middle">${label([portraitCenter[0], nameY], words[encounter.body], 'map-name')}</g>`,
    ]
  } else {
    guides = planetaryOrbits.map(({ id, points }) => path(points.map(toScreen), 'planet-orbit', bodies[id].color))
    if (tilted) guides.push(path([[0, center[1]], [width, center[1]]], 'map-ecliptic'))
    guides.push(circle(center, 10, 'fill="#f6c77e" opacity=".11"'), circle(center, 4.6, 'fill="#f6c77e"'))
    if (!tilted) guides.push(label([center[0] + 9, center[1] + 4], words.sun, 'map-name'))
  }

  const [rangeStart, end] = range()
  const start = Math.max(rangeStart, trackStart)
  const segments = [
    { start: Math.max(start, mission.approximateUntil ?? start), end: Math.min(end, mission.forecast ?? end), style: '', name: words.observed },
    { start, end: Math.min(end, mission.approximateUntil ?? start), style: 'approximate', name: words.approximate },
    { start: Math.max(start, mission.forecast ?? end), end, style: 'forecast', name: words.predicted },
  ].filter((segment) => segment.start < segment.end)
  const paths = segments.map((segment) => {
    const points = pathBetween(track, segment.start, segment.end).map(screen)
    const classes = `track ${segment.style}`
    return (ringed ? path(points, `${classes} track-separator`) : '') + path(points, classes)
  })

  const legendFirstRow = 23
  const legendRowHeight = 18
  const legend = segments.map((segment, i) => {
    const y = legendFirstRow + i * legendRowHeight
    return `<path d="M16 ${y - 4}h17" class="track ${segment.style}"/>${label([40, y], segment.name, 'map-legend')}`
  })
  const legendBottom = legendFirstRow + (segments.length - 1) * legendRowHeight + 7

  const unit = encounter ? 1 : AU
  const available = (width * .2) / scale / unit
  const magnitude = 10 ** Math.floor(Math.log10(available))
  const step = ([5, 2, 1].find((n) => n * magnitude <= available) ?? 1) * magnitude
  const bar = scale * unit * step
  const scaleBar = `<path d="M16 ${height - 17}v-5h${round(bar)}v5" class="map-guide"/>${label([16, height - 28], `${number.format(step)} ${encounter ? 'km' : 'AU'}`, 'map-legend')}`

  const plotEvents = (encounter ? [focused] : tilted ? milestones : [focused, ...milestones.filter((event) => event !== focused)])
    .map((event) => ({ event, point: screen(position(event.time < trackStart ? data.planets[event.body] : track, event.time)) }))
  const labelStart = Math.max(...plotEvents.map(({ point }) => point[1])) + 30
  const pins = plotEvents.map(({ event, point }, index) => {
    const active = event === focused
    const title = events[event.id]
    const marker = `<title>${title}</title>${circle(point, active ? 6.5 : 5.3, '')}${circle(point, 2, '')}`
    const group = `<g data-map-event="${event.id}" class="map-event ${active ? 'active' : 'nearby'}">${marker}`
    const classes = active ? 'map-label focus' : 'map-name'
    if (tilted) {
      const margin = 10 + title.length * 3.8
      const x = clamp(point[0], margin, width - margin)
      const y = labelStart + index * 22
      const leader = path([[point[0], point[1] + 7], [x, y - 13]], 'map-event-line')
      return `${group}${leader}<g text-anchor="middle">${label([x, y], title, `${classes} map-event-label`)}</g></g>`
    }
    if (encounter) {
      const alignRight = point[0] + 12 + title.length * 7 > width - 10
      const anchor = alignRight ? 'end' : 'start'
      const x = alignRight ? width - 10 : point[0] + 12
      return `${group}</g><g text-anchor="${anchor}">${label([x, point[1] - 12], title, classes)}</g>`
    }
    const textX = clamp(point[0] + 12, 12, width - Math.min(128, title.length * 6.8))
    const textY = point[1] > height - 44 ? point[1] - 15 : point[1] + 19
    const hasRoom = plotEvents.slice(0, index).every((pin) => Math.hypot(pin.point[0] - point[0], pin.point[1] - point[1]) > 42)
    return `${group}</g>${hasRoom ? label([textX, textY], title, classes) : ''}`
  }).reverse()
  fixed.innerHTML = [...grid, ...guides, ...paths, ...pins, ...legend, scaleBar].join('')

  renderPositions = () => {
    const mark = time < trackStart ? undefined : screen(position(track, time))
    const planets = planetaryOrbits.map(({ id }) => {
      const point = screen(position(data.planets[id], time))
      const marker = circle(point, id === 'jupiter' || id === 'saturn' ? 4.4 : 3.25, `fill="${bodies[id].color}" stroke="#0a1424" stroke-width="1"`)
      if (tilted) return marker
      const closeToCraft = mark && Math.hypot(point[0] - mark[0], point[1] - mark[1]) < 20
      const x = clamp(point[0] + 8, 10, width - words[id].length * 6.5)
      const y = point[1] - (closeToCraft ? 12 : 7)
      return marker + label([x, y], words[id], 'map-name')
    })
    const speeds = mark && speedToggle.checked ? speedsAt(track, time) : {}
    const readings: SpeedReading[] = []
    if (speeds.center !== undefined) readings.push({ value: `${number.format(speeds.center)} km/s`, reference })
    if (encounter && speeds.sun !== undefined) readings.push({ value: `${number.format(speeds.sun)} km/s`, reference: words.relativeToSun })
    speedReading.hidden = readings.length === 0
    speedReading.value = readings.map(({ value, reference }) => `${value} ${reference}`).join('. ')
    const spacecraft = mark ? `<g transform="translate(${coordinates(mark)})" stroke="#0b101b" stroke-linejoin="round">
      <path d="M-11 -4h6v3h2v-5h6v5h2v-3h6v8H5V1H3v5h-6V1h-2v3h-6Z" fill="#ffe4b2" stroke-width="1.5"/>
      <path d="M-8 -4v8 M8 -4v8" stroke-width=".8"/>
    </g>` : ''
    moving.innerHTML = planets.join('') + (mark && readings.length ? speedBadge(mark, width, height, readings, tilted ? legendBottom : undefined) : '')
      + spacecraft
  }
}

function renderSpeedComparisons() {
  for (const meter of speedComparisons) {
    const velocity = data.encounters[meter.dataset.speed!]?.velocity
    if (!velocity) continue
    const maximum = Math.max(...velocity.map((vector) => Math.hypot(...vector)))
    const cells = velocity.map(([x, y, z], index) => {
      const speed = Math.hypot(x, y, z)
      const size = speed / maximum * 30
      const direction = Math.atan2(-y, x) * 180 / Math.PI
      return `<div><svg viewBox="0 0 70 54" aria-hidden="true"><g transform="translate(35 27) rotate(${direction})" fill="none" stroke="#f4be7a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M${-size} 0H${size}m-7 -5 7 5-7 5"/></g></svg><span>${index === 0 ? words.before : words.after}</span><strong>${number.format(speed)} km/s</strong></div>`
    })
    meter.innerHTML = `<h4>${words.speed}</h4><div class="speed-values">${cells.join('')}</div><small>${words.speedContext}</small>`
    meter.hidden = false
  }
}

try {
  const response = await fetch(`/data/${slug}.json`, { cache: 'no-cache' })
  if (!response.ok) throw new Error(`Track HTTP ${response.status}`)
  data = await response.json() as Data
  pick('#loading').hidden = true
  for (const button of [...eventButtons, ...detailButtons, ...viewButtons, play, scrub, speedToggle]) button.disabled = false
  try { speedToggle.checked = localStorage.getItem(speedPreference) !== 'false' } catch { /* The control also works without storage. */ }
  renderSpeedComparisons()
  changeView(view)

  for (const button of viewButtons) button.addEventListener('click', () => changeView(button.dataset.view as View))
  for (const button of eventButtons) button.addEventListener('click', () => {
    focusEvent(button.dataset.event!, timelineMarkers.contains(button) ? view : 'flyby')
  })
  for (const button of timelineButtons) {
    button.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return
      lastTimelineHover = button
      showTimelineHint(button)
    })
    button.addEventListener('focus', () => {
      if (button.matches(':focus-visible')) showTimelineHint(button)
    })
    button.addEventListener('blur', () => showTimelineHint(lastTimelineHover))
  }
  timeline.addEventListener('pointerleave', () => {
    lastTimelineHover = undefined
    if (!timelineHint.hidden) showTimelineHint(timelineMarkers.querySelector<HTMLButtonElement>('button:focus-visible') ?? undefined)
  })
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return
    lastTimelineHover = undefined
    showTimelineHint()
  })
  for (const button of detailButtons) button.addEventListener('click', () => {
    if (view === 'flyby') changeView('overview')
    else focusEvent(button.dataset.openFlyby!)
    pick('#trajectory').focus({ preventScroll: true })
    if (matchMedia('(max-width: 730px)').matches) pick('#trajectory').scrollIntoView()
  })
  map.addEventListener('click', ({ target, clientX, clientY }) => {
    if (!(target instanceof SVGElement)) return
    let marker = target.closest<SVGGElement>('[data-map-event]')
    if (!marker) return
    if (view === 'tilted' && target instanceof SVGCircleElement) {
      // SVG paint order can put a farther dot on top of a closer one.
      let nearestDistance = Infinity
      for (const dot of document.elementsFromPoint(clientX, clientY)) {
        if (!(dot instanceof SVGCircleElement)) continue
        const candidate = dot.closest<SVGGElement>('[data-map-event]')
        if (!candidate) continue
        const { x, y, width, height } = dot.getBoundingClientRect()
        const distance = Math.hypot(clientX - x - width / 2, clientY - y - height / 2)
        if (distance >= nearestDistance) continue
        nearestDistance = distance
        marker = candidate
      }
    }
    focusEvent(marker.dataset.mapEvent!)
  })
  play.addEventListener('click', togglePlayback)
  speedToggle.addEventListener('change', () => {
    try { localStorage.setItem(speedPreference, String(speedToggle.checked)) } catch { /* Keep the choice for this page. */ }
    renderPositions()
  })
  scrub.addEventListener('input', () => {
    pause()
    const [start, end] = range()
    time = start + Number(scrub.value) / Number(scrub.max) * (end - start)
    readout()
    updateLinks()
  })
  for (const link of localeLinks) link.addEventListener('click', updateLinks)
  new ResizeObserver(() => {
    layoutTimelineMarkers()
    drawMap()
    readout()
  }).observe(host)
} catch (error) {
  pick('#loading').hidden = false
  pick('#loading').textContent = words.loadError
  console.error(error)
}
