import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, GitFork, Clock, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import type { GithubRepository } from '../../types/github';
import { RepoSkeleton } from './Skeleton';

const LANG_COLORS: Record<string, string> = {
  Python: 'text-yellow-400',
  TypeScript: 'text-blue-400',
  JavaScript: 'text-yellow-300',
  Go: 'text-cyan-400',
  Rust: 'text-orange-400',
  Java: 'text-red-400',
  'C++': 'text-blue-300',
  C: 'text-gray-400',
  Shell: 'text-green-400',
  HTML: 'text-orange-300',
  CSS: 'text-indigo-400',
};

function langColor(lang: string): string {
  return LANG_COLORS[lang] ?? 'text-[#6b6b7e]';
}

function relativeTime(dateStr: string): string {
  const days = Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
  if (days === 0) return 'today';
  if (days === 1) return '1d ago';
  if (days < 30) return `${days}d ago`;
  if (days < 365) return `${Math.floor(days / 30)}mo ago`;
  return `${Math.floor(days / 365)}y ago`;
}

interface Props {
  repos: GithubRepository[] | null;
  loading: boolean;
  error: string | null;
}

type SortKey = 'updated' | 'stars';

export default function RepoList({ repos, loading, error }: Props) {
  const [sort, setSort] = useState<SortKey>('updated');
  const [langFilter, setLangFilter] = useState<string>('All');
  const [expanded, setExpanded] = useState(false);

  const languages = useMemo(() => {
    if (!repos) return [];
    const langs = repos.map(r => r.language).filter(Boolean) as string[];
    return ['All', ...Array.from(new Set(langs)).sort()];
  }, [repos]);

  const filtered = useMemo(() => {
    if (!repos) return [];
    let list = langFilter === 'All' ? repos : repos.filter(r => r.language === langFilter);
    if (sort === 'stars') list = [...list].sort((a, b) => b.stars - a.stars);
    return list;
  }, [repos, sort, langFilter]);

  const visible = expanded ? filtered : filtered.slice(0, 6);

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1 bg-white/[0.03] border border-white/5 rounded-lg p-0.5">
          {(['updated', 'stars'] as SortKey[]).map(s => (
            <button
              key={s}
              onClick={() => setSort(s)}
              className={`text-[11px] px-3 py-1 rounded-md transition-colors ${
                sort === s
                  ? 'bg-white/8 text-white'
                  : 'text-[#3a3a4e] hover:text-[#6b6b7e]'
              }`}
            >
              {s === 'updated' ? 'Recently Updated' : 'Most Stars'}
            </button>
          ))}
        </div>

        {languages.length > 1 && (
          <div className="flex flex-wrap gap-1">
            {languages.slice(0, 8).map(lang => (
              <button
                key={lang}
                onClick={() => setLangFilter(lang)}
                className={`text-[11px] px-2.5 py-1 rounded-md border transition-colors ${
                  langFilter === lang
                    ? 'border-indigo-500/40 text-indigo-400 bg-indigo-500/10'
                    : 'border-white/5 text-[#3a3a4e] hover:text-[#6b6b7e] hover:border-white/10'
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grid */}
      {loading ? (
        <RepoSkeleton />
      ) : error ? (
        <div className="py-8 text-center text-xs text-[#3a3a4e]">Repository data unavailable</div>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <AnimatePresence mode="popLayout">
              {visible.map((repo, i) => (
                <motion.a
                  key={repo.id}
                  href={repo.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ delay: i * 0.04, duration: 0.35 }}
                  className="group bg-white/[0.02] border border-white/5 rounded-xl p-4 hover:border-white/10 hover:bg-white/[0.03] transition-all duration-200 block space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="text-sm font-medium text-white group-hover:text-indigo-200 transition-colors truncate">
                        {repo.name}
                      </h4>
                      {repo.fork && (
                        <span className="text-[9px] text-[#3a3a4e] tracking-widest uppercase">Fork</span>
                      )}
                    </div>
                    <ExternalLink
                      size={12}
                      className="text-[#2a2a3a] group-hover:text-indigo-400 transition-colors flex-shrink-0 mt-0.5"
                    />
                  </div>

                  <p className="text-[12px] text-[#4a4a5e] leading-relaxed line-clamp-2 min-h-[2.5rem]">
                    {repo.description ?? 'No description'}
                  </p>

                  <div className="flex items-center gap-3 text-[11px]">
                    {repo.language && (
                      <span className={`flex items-center gap-1 ${langColor(repo.language)}`}>
                        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" />
                        {repo.language}
                      </span>
                    )}
                    {repo.stars > 0 && (
                      <span className="flex items-center gap-1 text-[#3a3a4e]">
                        <Star size={11} />
                        {repo.stars}
                      </span>
                    )}
                    {repo.forks > 0 && (
                      <span className="flex items-center gap-1 text-[#3a3a4e]">
                        <GitFork size={11} />
                        {repo.forks}
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-[#2a2a3a] ml-auto">
                      <Clock size={10} />
                      {relativeTime(repo.updatedAt)}
                    </span>
                  </div>
                </motion.a>
              ))}
            </AnimatePresence>
          </div>

          {filtered.length > 6 && (
            <button
              onClick={() => setExpanded(e => !e)}
              className="flex items-center gap-1.5 mx-auto text-xs text-[#3a3a4e] hover:text-[#6b6b7e] transition-colors mt-2"
            >
              {expanded ? (
                <><ChevronUp size={13} /> Show less</>
              ) : (
                <><ChevronDown size={13} /> Show {filtered.length - 6} more repositories</>
              )}
            </button>
          )}
        </>
      )}
    </div>
  );
}
