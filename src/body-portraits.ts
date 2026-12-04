import { bodies } from './catalog.mjs'

type PlanetaryBody = keyof typeof bodies | 'mercury' | 'moon'
type IllustratedBody = PlanetaryBody | 'sun'
type RingBand = [radius: number, width: number, color: string]
type RingSystem = { opening: number; bands: RingBand[] }
type Portrait = { tilt: number; color: string; surface: string; details: string; rings?: RingSystem; outline?: string }

// Each illustration keeps the same orientation across the atlas.
const portraits: Record<PlanetaryBody, Portrait> = {
  mercury: { tilt: -.034, color: '#b6b6b9', surface: '#999496', details: `
    <path fill="#b0aba7" d="M-45-18Q-30-36-15-33l10 10 19-5 14 10-7 9-19 5-7 13-16 4-18-10zM-35 25l23-4 9 11 23 1 10 13H-34z"/>
    <g fill="#6e6a70" stroke="#c1b9b2" stroke-width="1.45">
      <circle cx="-17" cy="-14" r="8.5"/><circle cx="12" cy="-21" r="5"/>
      <circle cx="19" cy="8" r="12"/><circle cx="-21" cy="18" r="6"/>
      <circle cx="-35" cy="-2" r="3.5"/><circle cx="2" cy="28" r="4.5"/>
    </g>
    <path d="M17 7l-9-13m10 12 7-15m-4 17 15-4M18 10l-9 12" stroke="#d1c6ba" stroke-width="1.2" opacity=".67"/>` },
  venus: { tilt: -177.4, color: bodies.venus.color, surface: '#d3a968', details: `
    <path fill="#eed5a1" d="M-49-26q32-12 68 2 16 6 29 3v12q-23 3-49-8-25-10-48 3zm0 18q20-1 44 11 25 12 54 0v14q-29 10-59-1-19-8-39-8zm7 36q30-9 56 5 15 6 28 1v13h-84z"/>
    <path d="M-42-21q27-9 59 3 15 6 28 5M-44 4q17 0 36 9 28 13 50 3m-70 18q17-3 30 2" fill="none" stroke="#fae6be" stroke-width="2.8" stroke-linecap="round" opacity=".84"/>` },
  earth: { tilt: 0, color: bodies.earth.color, surface: '#346eaa', details: `
    <path fill="#73b29c" d="M-29-38l13-4 7 7-2 7-12 2 1 8-8 3-10-7zm3 19 10-3 9 7 14 2 4 8-8 6-1 8-9 13-7-4-1-10-9-12-6-5zm18 26 15 1 12 9-3 12-12 11-2 10-7-3-2-14-7-12z"/>
    <path fill="#9bc4af" d="M-16-43l14-6 10 6-1 8-9 5-7-3z"/>
    <path d="M-43 5q16-8 23-4t18 2m8 22q14-7 33-2" fill="none" stroke="#e1eff3" stroke-width="2.5" stroke-linecap="round" opacity=".68"/>` },
  mars: { tilt: -25.19, color: bodies.mars.color, surface: '#c77757', details: `
    <path fill="#975342" d="M-43-3Q-32-18-22-13l14 9 10-1 7 9-6 9-18-2-13 8-16-6zM10 18l14-10 25 4-4 21-16 8-13-7z"/>
    <path fill="#e9af8b" d="M-33-33q20-13 33-10l-3 7-13 6-12-1z"/>
    <path fill="#f4dcc6" d="M-13-43H17l-7 6-11 1-11-4z"/>
    <path d="M-21 4q14-3 24 4l10 2" fill="none" stroke="#753f38" stroke-width="2.5" stroke-linecap="round"/>` },
  jupiter: { tilt: -7, color: bodies.jupiter.color, surface: '#d7ae88',
    rings: { opening: .2, bands: [[64, 2.5, '#aa927a'], [59, .8, '#877c75']] }, details: `
    <path fill="#f6d5ad" d="M-48-30q38 13 96 5v11q-51 9-96-4zm0 28q40 12 96 4v13q-49 9-96-4zm0 27q53 11 96 1v9q-37 12-96 0z"/>
    <path fill="#aa6b54" d="M-49-14q45 14 98 1v8q-56 15-98 1zm0 30q54 12 98 0v6q-49 11-98 1z"/>
    <ellipse cx="18" cy="17" rx="13" ry="6.3" fill="#b45b45"/><ellipse cx="17" cy="16" rx="8" ry="3" fill="#e6a487"/>` },
  saturn: { tilt: -23, color: bodies.saturn.color, surface: '#d4bd83',
    rings: { opening: .36, bands: [[56, 7, '#a59876'], [66, 9, '#e2cc9c'], [75, 4, '#b9a884']] }, details: `
    <path fill="#eddbb1" d="M-46-27q47 10 92 0v9q-48 9-92 0zm0 24q47 9 92 0v10q-47 9-92 0z"/>
    <path fill="#ad9567" opacity=".66" d="M-46-14q49 10 92-1v4q-47 11-92 1zm0 38q47 9 92 0v5q-47 9-92 0z"/>` },
  uranus: { tilt: -70, color: bodies.uranus.color, surface: '#7ac7c4',
    rings: { opening: .32, bands: [[54, 1.4, '#6b969e'], [59, 2.3, '#a2c5c4'], [65, 1.2, '#7c9ba9']] }, details: `
    <path fill="#bcf0e8" opacity=".64" d="M-44-32Q0-11 44-32V-44H-44Z"/>
    <path d="M-42-13Q0 10 42-13" fill="none" stroke="#b1e4df" stroke-width="3" opacity=".5"/>` },
  neptune: { tilt: 17, color: bodies.neptune.color, surface: '#5a79c0',
    rings: { opening: .33, bands: [[56, 1.4, '#7787a6'], [67, 1.6, '#869bbb']] }, details: `
    <path fill="#86a5d6" d="M-45-17q34 12 87 0l5 8q-57 13-92 2zm0 33q48 14 90 1l-3 8q-39 13-87 1z"/>
    <path d="M-20-9q13 3 23 1m7 32q9 1 20-3" fill="none" stroke="#cee0fa" stroke-width="2.6" stroke-linecap="round" opacity=".78"/>` },
  pluto: { tilt: 0, color: bodies.pluto.color, surface: '#ae816a', details: `
    <path fill="#d1a28a" d="M-45-29q23-18 46-13l11 12-10 13-20-5-20 13zm-2 52 22-19 18 11 9 28h-48z"/>
    <path fill="#f1ddc5" d="M2-8C-13-27-28-12-20 5q5 11 22 22 25-21 28-33C34-24 14-25 2-8Z"/>
    <path fill="#c49a83" d="M-41 11l9-8 8 4-2 10zm57 12 10-11 12-7 6 13-19 15z"/>` },
  arrokoth: { tilt: 0, color: bodies.arrokoth.color, surface: '#a7604e',
    outline: 'M-43 4C-45-13-31-25-13-23-2-22 6-15 9-7 15-16 25-22 35-15 46-8 45 5 37 14 30 22 18 20 9 13 4 25-17 29-32 21-39 17-42 11-43 4Z',
    details: `<path fill="#c28a73" d="M-33 3q11-14 30-11L8 2l-7 11-15 4-13-4zm51-10q10-8 18 1l-4 10-9 1z"/>
      <path d="M7 0q4 4 2 12" stroke="#ebaf8e" stroke-width="2" fill="none"/>` },
  moon: { tilt: -6.68, color: '#d0d4dc', surface: '#b7bcc5', details: `
    <path fill="#727d90" d="M-33-26q8-7 15-4l5 6 7 1 4 7-3 6-10 3-6 9 2 9-6 9-7-5 2-9-5-8 1-10-4-6zm13-5q5-9 15-7l5 6-2 7-9 2zm24 12q7-10 14-3l2 5 9 5 2 8-6 3-3 9-9 2-3-7-9-5-1-10zm23-1q8-6 11 2l-2 7-6 1-5-4z"/>
    <circle cx="-15" cy="4" r="4.5" fill="#d3d8df"/>
    <path d="M-4 24L-24-2m20 26L2-5m-6 29l26-13M-4 24l24 8m-24-8l-12 15m12-15-32 5" fill="none" stroke="#edf0f3" stroke-width="1.7" stroke-linecap="round" opacity=".66"/>
    <circle cx="-4" cy="24" r="3.1" fill="#ebeff6"/>` },
}

export const hasRings = (id: IllustratedBody) => id !== 'sun' && Boolean(portraits[id].rings)

const discRadius = 43
export const portraitViewBox = '-83 -66 166 132'
const ringDisplayScale = (discScale: number) => Math.max(discScale, 9 / discRadius)

export function portraitBottom(id: PlanetaryBody, radius: number) {
  const { rings, tilt } = portraits[id]
  if (!rings) return radius
  const scale = ringDisplayScale(radius / discRadius)
  const angle = tilt * Math.PI / 180
  const verticalScale = scale * Math.hypot(Math.sin(angle), rings.opening * Math.cos(angle))
  return Math.max(radius, ...rings.bands.map(([r, width]) => r * verticalScale + Math.max(.8, width * scale) / 2))
}

function drawRings(id: PlanetaryBody, front: boolean, discScale: number) {
  const { rings } = portraits[id]
  if (!rings) return ''
  const scale = ringDisplayScale(discScale)
  const { opening, bands } = rings
  const arc = (radius: number) => {
    const start = front ? radius : -radius
    return `M${start} 0A${radius} ${(radius * opening).toFixed(2)} 0 0 1 ${-start} 0`
  }
  const paths = bands.map(([radius, width, color]) =>
    `<path d="${arc(radius)}" stroke="${color}" stroke-width="${Math.max(width, .8 / scale)}"/>`,
  ).join('')
  const arcs = id === 'neptune' && front
    ? `<path d="${arc(bands[bands.length - 1][0])}" pathLength="100" stroke="#b7c4e2" stroke-width="${Math.max(3, 1 / scale)}" stroke-linecap="round" stroke-dasharray="4 3 4 3 4 3 4 75" stroke-dashoffset="-4"/>`
    : ''
  return `<g fill="none" class="portrait-rings" transform="scale(${scale / discScale})">${paths}${arcs}</g>`
}

function sunPortrait(scale: number) {
  const corona = 'portrait-solar-corona'
  const disc = 'portrait-solar-disc'
  const granules = 'portrait-solar-granules'
  return `<g data-portrait="sun" transform="scale(${scale})">
    <defs>
      <radialGradient id="${corona}">
        <stop offset=".62" stop-color="#ff9d48" stop-opacity=".66"/>
        <stop offset=".76" stop-color="#ff7934" stop-opacity=".28"/>
        <stop offset="1" stop-color="#ff7934" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${disc}">
        <stop stop-color="#fff5c4"/>
        <stop offset=".58" stop-color="#ffdc75"/>
        <stop offset=".93" stop-color="#ff9e34"/>
        <stop offset="1" stop-color="#f97b25"/>
      </radialGradient>
      <pattern id="${granules}" width="19" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(-13)">
        <path d="M1 3l.9-.6 1.5.8-.5 1.3-1.7-.3zm5 7 1.4-1 1.7.8-.7 1.4-1.9.2zm7-6 1.6-1.4 1.4.8-.1 1.2-1.7.7zm1 10 2.2-1.3 1.2 1.1-.8 1.2-1.6.2z" fill="#fff1aa" opacity=".88"/>
        <path d="M5 2h2l.7 1.2-1.3.9zm5 5 1.8-.6 1.5 1.2-1.2 1.2zm-8 6 1.7-.4 1.2 1-1 1.3-1.7-.4zm14-6 1.8.2.4 1.5-1.1.3z" fill="#e57427" opacity=".42"/>
      </pattern>
    </defs>
    <circle r="65" fill="url(#${corona})"/>
    <circle r="${discRadius}" fill="url(#${disc})"/>
    <circle r="${discRadius}" fill="url(#${granules})"/>
  </g>`
}

export function bodyPortrait(id: IllustratedBody, radius = discRadius) {
  const scale = radius / discRadius
  if (id === 'sun') return sunPortrait(scale)
  const { tilt, color, surface, details, outline } = portraits[id]
  const shape = (attributes = '') => outline ? `<path d="${outline}" ${attributes}/>` : `<circle r="${discRadius}" ${attributes}/>`
  const clip = `portrait-disc-${id}`
  const light = `portrait-light-${id}`
  return `<g data-portrait="${id}" transform="scale(${scale})">
    <defs>
      <clipPath id="${clip}">${shape()}</clipPath>
      <radialGradient id="${light}" cx="29%" cy="25%" r="81%">
        <stop stop-color="#fff0d3" stop-opacity=".24"/>
        <stop offset=".43" stop-color="#fff0d3" stop-opacity="0"/>
        <stop offset="1" stop-color="#101d36" stop-opacity=".59"/>
      </radialGradient>
    </defs>
    <g transform="rotate(${tilt})">
      ${drawRings(id, false, scale)}
      ${shape(`fill="${surface}"`)}
      <g clip-path="url(#${clip})">${details}</g>
      ${shape(`fill="url(#${light})" stroke="${color}" stroke-opacity=".55" stroke-width=".7" transform="rotate(${-tilt})"`)}
      ${drawRings(id, true, scale)}
    </g>
  </g>`
}
