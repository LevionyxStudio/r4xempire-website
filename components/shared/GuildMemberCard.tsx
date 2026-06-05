import { cn } from '@/lib/utils';
import { Crown, Shield, User } from 'lucide-react';
import { GuildTeamMember } from '@/types';

interface GuildMemberCardProps extends GuildTeamMember {}

const getRankColor = (rank: string) => {
  const r = rank.toLowerCase();
  if (r.includes('heroic') || r.includes('grand master')) return 'text-amber-400 bg-amber-500/20 border-amber-500/50';
  if (r.includes('master')) return 'text-blue-400 bg-blue-500/20 border-blue-500/50';
  if (r.includes('diamond')) return 'text-cyan-400 bg-cyan-500/20 border-cyan-500/50';
  return 'text-gray-400 bg-gray-500/20 border-gray-500/50';
};

export default function GuildMemberCard({ ign, role, brRank, csRank, level }: GuildMemberCardProps) {
  const isLeader = role === 'Leader';
  const isActing = role === 'Acting Leader';
  const isLeadership = isLeader || isActing;

  if (isLeadership) {
    return (
      <div className={cn(
        "relative h-full flex flex-col rounded-2xl p-6 md:p-8 overflow-hidden transition-all duration-300 group",
        isLeader 
          ? "bg-gradient-to-br from-amber-950/50 to-black border border-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.35)]" 
          : "bg-gradient-to-br from-slate-900 to-black border border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.15)]"
      )}>
        {/* Animated Gold Gradient Border for Leader */}
        {isLeader && (
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-amber-300 to-amber-500 opacity-20 group-hover:opacity-40 animate-[spin_4s_linear_infinite] [mask-image:linear-gradient(white,transparent)] pointer-events-none" />
        )}

        {/* Top Label */}
        <div className={cn(
          "relative z-10 text-center text-xs tracking-widest font-bold mb-6",
          isLeader ? "text-amber-500" : "text-amber-400/70"
        )}>
          {isLeader ? "GUILD LEADER" : "ACTING LEADER"}
        </div>

        {/* Top Section */}
        <div className="relative z-10 flex flex-col items-center flex-1">
          {/* Avatar Placeholder */}
          <div className="relative mb-4">
            {isLeader && (
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 text-amber-500 z-10">
                <Crown className="w-7 h-7 fill-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
              </div>
            )}
            <div className={cn(
              "rounded-full flex items-center justify-center p-0.5 relative",
              isLeader ? "w-20 h-20 bg-gradient-to-tr from-amber-400 to-amber-600 ring-2 ring-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.5)]" 
              : "w-20 h-20 bg-gradient-to-tr from-amber-500 to-orange-500 ring-2 ring-amber-500/50 animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.2)]"
            )}>
              <div className="w-full h-full bg-[#111111] rounded-full flex items-center justify-center">
                <span className="font-heading font-bold text-white text-3xl">
                  {ign.substring(0, 2).toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          <h3 className={cn(
            "font-heading font-bold text-white leading-none mb-3 transition-colors text-2xl tracking-wide",
            isLeader ? "group-hover:text-amber-400" : "group-hover:text-amber-200"
          )}>
            {ign}
          </h3>
          
          {/* Role Badge */}
          <div className={cn(
            'inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs uppercase font-bold tracking-wider',
            isLeader ? "text-amber-950 bg-amber-500 border-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.5)]" 
            : "text-amber-400 bg-amber-500/10 border-amber-500/30"
          )}>
            {isLeader ? <Crown className="w-3.5 h-3.5" /> : <Shield className="w-3.5 h-3.5" />}
            {role}
          </div>
        </div>

        {/* Divider */}
        <div className={cn(
          "w-full my-6 relative z-10 border-t",
          isLeader ? "border-amber-500/20" : "border-amber-500/10"
        )} />

        {/* Bottom Section */}
        <div className="relative z-10 flex flex-col gap-3">
          <div className="flex justify-between items-center px-2">
            <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase">BR RANK</span> 
            <span className={cn('rounded-full px-3 py-1 text-xs font-bold border', getRankColor(brRank))}>
              {brRank}
            </span>
          </div>
          <div className="flex justify-between items-center px-2">
            <span className="text-muted-foreground text-xs font-bold tracking-wider uppercase">CS RANK</span> 
            <span className={cn('rounded-full px-3 py-1 text-xs font-bold border', getRankColor(csRank))}>
              {csRank}
            </span>
          </div>
          <div className="flex justify-between items-center px-2 mt-1">
            <span className="text-xs text-muted-foreground font-bold tracking-wider uppercase">Level</span>
            <span className={cn(
              isLeader ? "font-heading font-black tracking-tighter text-3xl text-amber-500 drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" 
                       : "text-amber-500 font-bold text-xl"
            )}>
              LVL {level}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Member Card
  return (
    <div className="relative h-full flex flex-col rounded-2xl p-6 overflow-hidden transition-all duration-300 group bg-white/5 backdrop-blur-sm border-t-2 border-amber-500/40 border-l border-r border-b border-white/10 hover:border-amber-500/50">
      <div className="flex gap-4 mb-6 relative z-10 items-center">
        <div className="relative">
          <div className="rounded-full flex items-center justify-center p-0.5 w-16 h-16 bg-gradient-to-tr from-amber-500 to-orange-600">
            <div className="w-full h-full bg-[#111111] rounded-full flex items-center justify-center">
              <span className="font-heading font-bold text-white text-xl">
                {ign.substring(0, 2).toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center items-start">
          <h3 className="font-heading font-bold text-white leading-none mb-2 transition-colors text-xl group-hover:text-amber-400">
            {ign}
          </h3>
          
          <div className="inline-flex w-fit items-center gap-1.5 px-2 py-1 rounded-full border text-[10px] uppercase font-bold tracking-wider text-amber-400 bg-amber-500/10 border-amber-500/20">
            <User className="w-3.5 h-3.5" />
            {role}
          </div>
        </div>
      </div>

      <div className="relative z-10 pt-4 flex flex-col gap-3 border-t border-white/10 mt-auto">
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground font-bold tracking-wider uppercase">BR Rank</span>
          <span className={cn('px-3 py-1 rounded-full text-xs font-bold border', getRankColor(brRank))}>
            {brRank}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground font-bold tracking-wider uppercase">CS Rank</span>
          <span className={cn('px-3 py-1 rounded-full text-xs font-bold border', getRankColor(csRank))}>
            {csRank}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-muted-foreground font-bold tracking-wider uppercase">Level</span>
          <span className="font-heading font-bold text-white">{level}</span>
        </div>
      </div>
    </div>
  );
}
