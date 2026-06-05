import { cn } from '@/lib/utils';
import { Crosshair, Target, HeartPulse, ShieldAlert } from 'lucide-react';

interface MemberCardProps {
  name: string;
  ign: string;
  role: 'Rusher' | 'Sniper' | 'Support' | 'IGL';
  kills: number;
  kd: number;
  level: number;
  rank: number;
}

const roleColors = {
  Rusher: 'text-red-500 bg-red-500/10 border-red-500/20',
  Sniper: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
  Support: 'text-green-500 bg-green-500/10 border-green-500/20',
  IGL: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
};

const roleIcons = {
  Rusher: Crosshair,
  Sniper: Target,
  Support: HeartPulse,
  IGL: ShieldAlert,
};

export default function MemberCard({ name, ign, role, kills, kd, level, rank }: MemberCardProps) {
  const Icon = roleIcons[role];

  return (
    <div className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 overflow-hidden hover:border-primary/50 transition-all duration-300 group">
      {/* Rank Badge */}
      <div className="absolute top-0 right-0 bg-primary/20 border-b border-l border-primary/20 px-4 py-1 rounded-bl-xl font-heading font-bold text-primary">
        #{rank}
      </div>

      <div className="flex items-center gap-4 mb-6">
        {/* Avatar Placeholder */}
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center p-0.5">
          <div className="w-full h-full bg-[#111111] rounded-full flex items-center justify-center">
            <span className="font-heading font-bold text-xl text-white">
              {ign.substring(0, 2).toUpperCase()}
            </span>
          </div>
        </div>

        <div>
          <h3 className="font-heading text-xl font-bold text-white leading-none mb-1 group-hover:text-primary transition-colors">
            {ign}
          </h3>
          <p className="text-sm text-muted-foreground">{name}</p>
        </div>
      </div>

      {/* Role Badge */}
      <div className={cn('inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold mb-6', roleColors[role])}>
        <Icon className="w-3.5 h-3.5" />
        {role}
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
        <div className="text-center">
          <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Kills</div>
          <div className="font-heading font-bold text-white">{kills.toLocaleString()}</div>
        </div>
        <div className="text-center border-l border-r border-white/10">
          <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">K/D</div>
          <div className="font-heading font-bold text-white">{kd.toFixed(2)}</div>
        </div>
        <div className="text-center">
          <div className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Level</div>
          <div className="font-heading font-bold text-white">{level}</div>
        </div>
      </div>
    </div>
  );
}
