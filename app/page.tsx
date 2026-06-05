import { Suspense } from 'react';
import HeroSection from '@/components/sections/HeroSection';
import GuildStats from '@/components/sections/GuildStats';
import GuildStatsSkeleton from '@/components/sections/GuildStatsSkeleton';
import GuildHierarchy from '@/components/sections/GuildHierarchy';
import RecruitmentCTA from '@/components/sections/RecruitmentCTA';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <Suspense fallback={<GuildStatsSkeleton />}>
        <GuildStats />
      </Suspense>
      <GuildHierarchy />
      <RecruitmentCTA />
    </div>
  );
}
