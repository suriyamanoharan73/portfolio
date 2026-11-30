import { motion } from 'framer-motion';
import { Activity, Flame, Award, BookOpen } from 'lucide-react';
import type { GithubProfile, GithubContributions } from '../../types/github';
import { StatsSkeleton } from './Skeleton';

interface Props {
  profile: GithubProfile | null;
  contributions: GithubContributions | null;
  loading: boolean;
}

const STATS = [
  {
    key: 'contributions',
    label: 'Contributions',
    icon: Activity,
    getValue: (_p: GithubProfile | null, c: GithubContributions | null) =>
      c ? c.totalContributions.toLocaleString() : '—',
    sub: 'this year',
  },
  {
    key: 'currentStreak',
    label: 'Current Streak',
    icon: Flame,
    getValue: (_p: GithubProfile | null, c: GithubContributions | null) =>
      c ? `${c.currentStreak}d` : '—',
    sub: 'days',
  },
  {
    key: 'longestStreak',
    label: 'Longest Streak',
    icon: Award,
    getValue: (_p: GithubProfile | null, c: GithubContributions | null) =>
      c ? `${c.longestStreak}d` : '—',
    sub: 'days',
  },
  {
    key: 'repos',
    label: 'Public Repos',
    icon: BookOpen,
    getValue: (p: GithubProfile | null) => (p ? p.publicRepos.toString() : '—'),
    sub: 'repositories',
  },
] as const;

export default function GithubStats({ profile, contributions, loading }: Props) {
  if (loading) return <StatsSkeleton />;

  return (
    <div className="flex flex-wrap gap-6">
      {STATS.map((stat, i) => {
        const Icon = stat.icon;
        const value = stat.getValue(profile, contributions);
        return (
          <motion.div
            key={stat.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="space-y-1"
          >
            <div className="flex items-center gap-1.5">
              <Icon size={11} className="text-indigo-500/70" />
              <p className="text-xs text-[#3a3a4e] tracking-wider uppercase">{stat.label}</p>
            </div>
            <p className="font-['Space_Grotesk'] text-2xl font-bold text-white leading-none">
              {value}
            </p>
            <p className="text-[11px] text-[#2a2a3a]">{stat.sub}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
