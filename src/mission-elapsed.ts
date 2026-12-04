const secondsPerDay = 86_400

function addUtcMonths(date: Date, months: number) {
  const result = new Date(date)
  result.setUTCMonth(date.getUTCMonth() + months + 1, 0)
  result.setUTCDate(Math.min(date.getUTCDate(), result.getUTCDate()))
  return result
}

export function missionElapsed(launchTime: number, eventTime: number) {
  const totalDays = Math.floor((eventTime - launchTime) / secondsPerDay)
  const launch = new Date(launchTime * 1000)
  const end = new Date((launchTime + totalDays * secondsPerDay) * 1000)
  let totalMonths = (end.getUTCFullYear() - launch.getUTCFullYear()) * 12 + end.getUTCMonth() - launch.getUTCMonth()
  let anniversary = addUtcMonths(launch, totalMonths)
  if (anniversary > end) {
    totalMonths -= 1
    anniversary = addUtcMonths(launch, totalMonths)
  }

  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
    days: (end.getTime() - anniversary.getTime()) / (secondsPerDay * 1000),
  }
}
