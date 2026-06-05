const FF_API_URL = "https://r4xempireapi.vercel.app"
const API_KEY = process.env.R4X_API_KEY!

export async function getPlayerBRStats(uid: string) {
  const res = await fetch(
    `${FF_API_URL}/get_player_stats?server=ind&uid=${uid}&matchmode=RANKED&gamemode=br`,
    { headers: { "x-api-key": API_KEY } }
  )
  if (!res.ok) return null
  const data = await res.json()
  
  const quad = data.data?.quadstats
  const duo = data.data?.duostats
  
  return {
    totalKills: (quad?.kills || 0) + (duo?.kills || 0),
    totalDeaths: (quad?.detailedstats?.deaths || 0) + (duo?.detailedstats?.deaths || 0),
    wins: (quad?.wins || 0) + (duo?.wins || 0),
    brPoints: quad?.detailedstats?.ratingPoints || 0,
    kd: Number((
      ((quad?.kills || 0) + (duo?.kills || 0)) / 
      ((quad?.detailedstats?.deaths || 1) + (duo?.detailedstats?.deaths || 1))
    ).toFixed(2))
  }
}

export async function getPlayerCSStats(uid: string) {
  const res = await fetch(
    `${FF_API_URL}/get_player_stats?server=ind&uid=${uid}&matchmode=RANKED&gamemode=cs`,
    { headers: { "x-api-key": API_KEY } }
  )
  if (!res.ok) return null
  const data = await res.json()
  
  const cs = data.data?.csstats
  
  return {
    csKills: cs?.kills || 0,
    csWins: cs?.wins || 0,
    csPoints: cs?.detailedstats?.ratingPoints || 0,
    mvp: cs?.detailedstats?.mvpCount || 0,
    csBestGame: cs?.detailedstats?.oneGameMostKills || 0
  }
}

export async function getFullPlayerStats(uid: string) {
  const [br, cs] = await Promise.all([
    getPlayerBRStats(uid),
    getPlayerCSStats(uid)
  ])
  return { br, cs }
}
