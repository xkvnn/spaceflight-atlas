const utc = (value) => Date.parse(`${value}Z`) / 1000
const milestone = (id, time, body, hours = 0) => ({ id, time: utc(time), body, hours })

export const bodies = {
  venus: { code: 299, radius: 6051.8, color: '#f1cd83' },
  earth: { code: 399, radius: 6371, color: '#82b5ff' },
  mars: { code: 499, radius: 3390, color: '#e89677' },
  jupiter: { code: 599, radius: 69911, color: '#e8c499' },
  saturn: { code: 699, radius: 58232, color: '#e3d7ad' },
  uranus: { code: 799, radius: 25362, color: '#a0e2e0' },
  neptune: { code: 899, radius: 24622, color: '#8f9eff' },
  pluto: { code: 999, radius: 1188, color: '#d9b69b' },
  arrokoth: { code: 2486958, radius: 18, color: '#cd8a73' },
}

// endedOn records the confirmed UTC calendar date (YYYY-MM-DD), or null while active.
export const catalog = {
  'europa-clipper': {
    name: 'Europa Clipper', organization: 'NASA', code: -159, start: utc('2024-10-14T16:14:00'), end: utc('2030-04-12T00:00:00'),
    endedOn: null,
    forecast: utc('2026-11-18T00:00:00'), stepDays: 3, initial: 'earth', azimuth: -0.26,
    bodies: ['earth', 'mars', 'jupiter'],
    milestones: [
      milestone('launch', '2024-10-14T16:14:00', 'earth'),
      { ...milestone('mars', '2025-03-01T17:57:00', 'mars', 1.25), compareVelocity: true },
      { ...milestone('earth', '2026-12-03T20:14:12', 'earth', 1.25), compareVelocity: true },
      { ...milestone('jupiter', '2030-04-11T18:00:00', 'jupiter'), planned: true },
    ],
  },
  'new-horizons': {
    name: 'New Horizons', organization: 'NASA', code: -98, start: utc('2006-01-19T19:00:00'), end: utc('2019-01-02T00:00:00'),
    // JPL's NH_merged trajectory begins at 19:50:13 UTC, after launch.
    trajectoryStart: utc('2006-01-19T19:51:00'), endedOn: null,
    // NH_merged uses predictive or reference solutions up to the reconstructed Pluto segment.
    approximateUntil: utc('2014-12-08T05:12:00'), stepDays: 5, initial: 'pluto', initialView: 'flyby', azimuth: 0.95,
    bodies: ['earth', 'jupiter', 'pluto', 'arrokoth'],
    milestones: [
      milestone('launch', '2006-01-19T19:00:00', 'earth'),
      { ...milestone('jupiter', '2007-02-28T05:43:40', 'jupiter', 18), compareVelocity: true },
      milestone('pluto', '2015-07-14T11:48:30', 'pluto', 1),
      milestone('arrokoth', '2019-01-01T05:33:20', 'arrokoth', 0.125),
    ],
  },
  'cassini-huygens': {
    name: 'Cassini–Huygens', organization: 'NASA / ESA / ASI', code: -82, start: utc('1997-10-15T08:43:00'), end: utc('2004-07-01T02:48:00'),
    // Horizons starts at 09:26:08.39 UTC, after launch.
    trajectoryStart: utc('1997-10-15T09:26:09'), endedOn: '2017-09-15',
    // cassini_merge combines reconstructed and reference solutions before the final tour reconstruction.
    approximateUntil: utc('2004-07-01T13:58:56'), stepDays: 3, initial: 'launch',
    bodies: ['venus', 'earth', 'jupiter', 'saturn'],
    milestones: [
      milestone('launch', '1997-10-15T08:43:00', 'earth'),
      { ...milestone('venus-1', '1998-04-26T13:44:41', 'venus', 0.25), compareVelocity: true },
      { ...milestone('venus-2', '1999-06-24T20:29:55', 'venus', 0.25), compareVelocity: true },
      { ...milestone('earth', '1999-08-18T03:28:26', 'earth', 0.25), compareVelocity: true },
      { ...milestone('jupiter', '2000-12-30T10:04:22', 'jupiter', 18), compareVelocity: true },
      milestone('saturn', '2004-07-01T02:48:00', 'saturn'),
    ],
  },
  'voyager-1': {
    name: 'Voyager 1', organization: 'NASA', code: -31, start: utc('1977-09-05T14:00:00'), end: utc('1982-04-01T00:00:00'),
    endedOn: null,
    approximateUntil: utc('1981-01-01T00:00:00'), stepDays: 4, initial: 'saturn', tilted: true, azimuth: 0.18,
    bodies: ['earth', 'jupiter', 'saturn'],
    milestones: [
      milestone('launch', '1977-09-05T14:00:00', 'earth'),
      milestone('jupiter', '1979-03-05T12:05:26', 'jupiter', 10),
      milestone('saturn', '1980-11-12T23:46:30', 'saturn', 10),
    ],
  },
  'voyager-2': {
    name: 'Voyager 2', organization: 'NASA', code: -32, start: utc('1977-08-20T15:32:00'), end: utc('1990-08-25T00:00:00'),
    endedOn: null,
    approximateUntil: utc('1989-08-29T00:00:00'), stepDays: 5, initial: 'neptune', tilted: true, azimuth: Math.PI / 3,
    bodies: ['earth', 'jupiter', 'saturn', 'uranus', 'neptune'],
    milestones: [
      milestone('launch', '1977-08-20T15:32:00', 'earth'),
      milestone('jupiter', '1979-07-09T22:29:51', 'jupiter', 10),
      milestone('saturn', '1981-08-26T03:24:57', 'saturn', 10),
      milestone('uranus', '1986-01-24T17:59:47', 'uranus', 10),
      milestone('neptune', '1989-08-25T03:56:36', 'neptune', 10),
    ],
  },
}
