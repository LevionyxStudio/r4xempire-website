import { guildTeam } from "@/data/members"
import { getFullPlayerStats } from "@/lib/ffapi"

export const revalidate = 3600 // refresh every 1 hour

export async function GET() {
  const membersWithStats = await Promise.all(
    guildTeam.map(async (member) => {
      const stats = await getFullPlayerStats(member.uid)
      return {
        ...member,
        brPoints: stats.br?.brPoints || 0,
        csPoints: stats.cs?.csPoints || 0,
        kd: stats.br?.kd || 0,
        totalKills: stats.br?.totalKills || 0,
        csWins: stats.cs?.csWins || 0,
        mvp: stats.cs?.mvp || 0,
      }
    })
  )
  
  return Response.json({ members: membersWithStats })
}
