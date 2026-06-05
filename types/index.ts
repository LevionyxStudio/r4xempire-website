export interface Member {
  id: number;
  name: string;
  ign: string;
  role: 'Rusher' | 'Sniper' | 'Support' | 'IGL';
  kills: number;
  kd: number;
  level: number;
  wins: number;
  rank: number;
}

export interface GuildStat {
  label: string;
  value: string;
  icon: string;
}

export interface GuildTeamMember {
  id: number;
  ign: string;
  role: 'Leader' | 'Acting Leader' | 'Member';
  brRank: string;
  csRank: string;
  level: number;
  uid: string;
  brPoints?: number;
  csPoints?: number;
  kd?: number;
  totalKills?: number;
  csWins?: number;
  mvp?: number;
}
