import { Users, Shield, Activity, DoorOpen } from 'lucide-react';

const guildData = {
  guildName: "R4X EMPIRE",
  guildLevel: 4,
  memberNum: 23,        // change to your actual member count
  capacity: 35,         // change to your actual guild capacity
};

export default function GuildStats() {
  const cards = [
    {
      id: 1,
      icon: Users,
      label: 'MEMBERS',
      value: `${guildData.memberNum} / ${guildData.capacity}`,
    },
    {
      id: 2,
      icon: Shield,
      label: 'GUILD LEVEL',
      value: `Level ${guildData.guildLevel}`,
    },
    {
      id: 3,
      icon: Activity,
      label: 'AVG K/D',
      value: "4.2",
    },
    {
      id: 4,
      icon: DoorOpen,
      label: 'SLOTS OPEN',
      value: `${guildData.capacity - guildData.memberNum}`,
    },
  ];

  return (
    <section className="py-16 relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:border-primary/50 transition-colors duration-300 group"
            >
              <card.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
              <div className="font-heading text-3xl md:text-4xl font-bold text-white mb-2">
                {card.value}
              </div>
              <div className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">
                {card.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
