import { Users, Shield, BadgeCheck, DoorOpen } from 'lucide-react';

export default function GuildStatsSkeleton() {
  const skeletonCards = [
    { icon: Users, label: 'MEMBERS' },
    { icon: Shield, label: 'GUILD LEVEL' },
    { icon: BadgeCheck, label: 'STATUS' },
    { icon: DoorOpen, label: 'ENTRY TYPE' },
  ];

  return (
    <section className="py-16 relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skeletonCards.map((card, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden"
            >
              {/* Shimmer animation */}
              <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent z-0" />
              
              <card.icon className="w-10 h-10 text-primary/50 mb-4 z-10" />
              
              <div className="w-24 h-10 bg-white/10 rounded-md mb-2 animate-pulse z-10" />
              
              <div className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider z-10">
                {card.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
