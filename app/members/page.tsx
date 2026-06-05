'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { GuildTeamMember } from '@/types';
import { cn } from '@/lib/utils';

export default function MembersPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' }>({ key: 'BR POINTS', direction: 'desc' });
  const [teamData, setTeamData] = useState<GuildTeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchMembers() {
      try {
        const res = await fetch('/api/members');
        const data = await res.json();
        setTeamData(data.members || []);
      } catch (error) {
        console.error('Failed to fetch members:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchMembers();
  }, []);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'desc';
    if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = 'asc';
    }
    setSortConfig({ key, direction });
  };

  // Filter members based on search query
  const filteredTeam = teamData.filter(member =>
    member.ign.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sortedMembers = [...filteredTeam].sort((a, b) => {
    let aValue: any;
    let bValue: any;

    if (sortConfig.key === 'IGN') {
      aValue = a.ign.toLowerCase();
      bValue = b.ign.toLowerCase();
    } else if (sortConfig.key === 'BR POINTS') {
      aValue = a.brPoints || 0;
      bValue = b.brPoints || 0;
    } else if (sortConfig.key === 'CS POINTS') {
      aValue = a.csPoints || 0;
      bValue = b.csPoints || 0;
    } else if (sortConfig.key === 'K/D RATIO') {
      aValue = a.kd || 0;
      bValue = b.kd || 0;
    } else if (sortConfig.key === 'TOTAL KILLS') {
      aValue = a.totalKills || 0;
      bValue = b.totalKills || 0;
    }

    if (aValue < bValue) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  return (
    <main className="min-h-screen pt-32 md:pt-40 pb-20 relative z-10">
      <div className="container mx-auto px-4">

        {/* Page Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-5xl md:text-6xl font-bold text-white mb-4 uppercase tracking-wider"
          >
            OUR <span className="text-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]">ROSTER</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground uppercase tracking-widest text-sm font-semibold mb-6"
          >
            Meet every member of R4X EMPIRE
          </motion.p>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3"
          >
            <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-bold text-gray-300">
              👥 23 Members
            </div>
            <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-bold text-gray-300">
              🏆 Guild Level 4
            </div>
            <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-bold text-gray-300">
              🟢 Recruiting
            </div>
          </motion.div>
        </div>

        {/* Search Bar */}
        <div className="max-w-xl mx-auto mb-8 relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-gray-500" />
          </div>
          <input
            type="text"
            placeholder="Search by IGN..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/50 transition-all"
          />
        </div>

        {/* Results State */}
        {isLoading ? (
          <div className="text-center py-10 text-gray-500 font-bold text-lg">
            Loading members...
          </div>
        ) : filteredTeam.length === 0 ? (
          <div className="text-center py-10 text-gray-500 font-bold text-lg">
            No members found
          </div>
        ) : (
          <div className="max-w-5xl mx-auto w-full">
            <div className="text-gray-400 text-sm mb-4 font-bold">
              Showing {sortedMembers.length} members
            </div>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#111111]">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-black/50 border-b border-amber-500/20 text-gray-400 text-xs uppercase tracking-wider">
                    <th className="px-6 py-4 font-bold whitespace-nowrap">#</th>
                    <th
                      className="px-6 py-4 font-bold cursor-pointer hover:text-amber-500 transition whitespace-nowrap"
                      onClick={() => handleSort('IGN')}
                    >
                      IGN {sortConfig.key === 'IGN' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th
                      className="px-6 py-4 font-bold cursor-pointer hover:text-amber-500 transition whitespace-nowrap"
                      onClick={() => handleSort('BR POINTS')}
                    >
                      BR POINTS {sortConfig.key === 'BR POINTS' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th
                      className="px-6 py-4 font-bold cursor-pointer hover:text-amber-500 transition whitespace-nowrap"
                      onClick={() => handleSort('CS POINTS')}
                    >
                      CS POINTS {sortConfig.key === 'CS POINTS' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th
                      className="px-6 py-4 font-bold cursor-pointer hover:text-amber-500 transition whitespace-nowrap"
                      onClick={() => handleSort('K/D RATIO')}
                    >
                      K/D RATIO {sortConfig.key === 'K/D RATIO' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th
                      className="px-6 py-4 font-bold cursor-pointer hover:text-amber-500 transition whitespace-nowrap"
                      onClick={() => handleSort('TOTAL KILLS')}
                    >
                      TOTAL KILLS {sortConfig.key === 'TOTAL KILLS' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedMembers.map((member, index) => (
                    <tr
                      key={member.id}
                      className={cn(
                        "border-b border-white/5 hover:bg-white/5 transition",
                        index % 2 === 1 ? "bg-white/[0.02]" : ""
                      )}
                    >
                      <td className="px-6 py-4 text-gray-500 text-sm font-bold">{index + 1}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-500 flex items-center justify-center font-bold text-xs border border-amber-500/20 flex-shrink-0">
                            {member.ign.substring(0, 2).toUpperCase()}
                          </div>
                          <span className="text-white font-medium whitespace-nowrap">{member.ign}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-3 py-1 rounded-full text-[11px] font-bold border whitespace-nowrap tracking-wider text-amber-400 bg-amber-500/20 border-amber-500/40">
                          {member.brPoints || 0}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex px-3 py-1 rounded-full text-[11px] font-bold border whitespace-nowrap tracking-wider text-blue-400 bg-blue-500/20 border-blue-500/40">
                          {member.csPoints || 0}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-white text-sm font-bold">
                        {member.kd?.toFixed(2) || '0.00'}
                      </td>
                      <td className="px-6 py-4 text-white text-sm font-bold">
                        {member.totalKills || 0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}
