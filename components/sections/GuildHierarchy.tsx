'use client';

import { motion } from 'framer-motion';
import { guildTeam } from '@/data/members';
import GuildMemberCard from '../shared/GuildMemberCard';

export default function GuildHierarchy() {
  const leader = guildTeam.find(m => m.role === 'Leader');
  const actingLeader = guildTeam.find(m => m.role === 'Acting Leader');
  const members = guildTeam.filter(m => m.role === 'Member');

  return (
    <section className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-4">
            Meet The <span className="text-primary">Team</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto uppercase tracking-widest text-sm font-semibold">
            The R4X EMPIRE roster
          </p>
        </div>

        {/* Leadership Tier */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
          {leader && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="h-full"
            >
              <GuildMemberCard {...leader} />
            </motion.div>
          )}

          {actingLeader && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="h-full"
            >
              <GuildMemberCard {...actingLeader} />
            </motion.div>
          )}
        </div>

        {/* Members Tier */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <GuildMemberCard {...member} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
