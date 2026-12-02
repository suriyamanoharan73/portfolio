import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './Icons';
import { useInView } from '../hooks/useInView';
import {
  useGithubProfile,
  useGithubContributions,
  // useGithubRepositories,
  // useGithubActivity,
} from '../hooks/useGithub';
import ContributionHeatmap from './github/ContributionHeatmap';
import GithubStats from './github/GithubStats';
// import RepoList from './github/RepoList';
// import ActivityFeed from './github/ActivityFeed';

export default function GithubSection() {
  const { ref, inView } = useInView(0.1);
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState(currentYear);

  const profileState = useGithubProfile();
  const contributionsState = useGithubContributions(year);
  // const reposState = useGithubRepositories();
  // const activityState = useGithubActivity();

  // Treat data as loading when it belongs to a different year (stale after year switch)
  const contribLoading =
    contributionsState.loading ||
    (contributionsState.data !== null && contributionsState.data.year !== year);

  return (
    <section id="github" className="relative py-10 sm:py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6" ref={ref}>

        {/* ── Top 2-column layout ─────────────────────────────────── */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">

          {/* Left — intro + stats */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div>
              <h2 className="font-['Space_Grotesk'] text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-none mt-4">
                CODE IS WHERE
                <br />
                <span className="text-[#3a3a4e]">I BUILD</span>
              </h2>
            </div>

            <p className="text-[#6b6b7e] leading-relaxed max-w-md">
              I enjoy exploring backend architecture, AI integrations, data structures, APIs, and
              real-world software engineering problems. My GitHub is where ideas take shape.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://github.com/suriyamanoharan73"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white/8 hover:border-white/20 transition-all duration-200"
              >
                <GithubIcon width={18} height={18} />
                <span className="text-sm font-medium truncate">github.com/suriyamanoharan73</span>
                <ExternalLink
                  size={13}
                  className="text-[#4a4a5e] group-hover:text-white transition-colors ml-auto"
                />
              </a>
            </div>

            {/* Real GitHub stats */}
            <GithubStats
              profile={profileState.data}
              contributions={contributionsState.data}
              loading={profileState.loading || contribLoading}
            />
          </motion.div>

          {/* Right — heatmap + interest areas */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            <ContributionHeatmap
              data={contributionsState.data}
              loading={contribLoading}
              error={contributionsState.error}
              year={year}
              onYearChange={setYear}
            />

            {/* Interest areas */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              {['Backend APIs', 'AI Integration', 'Real-Time Systems', 'Database Design'].map(area => (
                <div
                  key={area}
                  className="bg-white/[0.02] border border-white/5 rounded-xl px-4 py-3 text-xs text-[#6b6b7e]"
                >
                  {area}
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Repositories ───────────────────────────────────────── */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-14"
        >
          <div className="flex items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs text-[#3a3a4e] tracking-widest uppercase mb-1">Open Source</p>
              <h3 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white tracking-tight">
                REPOSITORIES
              </h3>
            </div>
            <a
              href="https://github.com/suriyamanoharan73?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#3a3a4e] hover:text-indigo-400 transition-colors flex items-center gap-1"
            >
              View all <ExternalLink size={11} />
            </a>
          </div>

          <RepoList
            repos={reposState.data}
            loading={reposState.loading}
            error={reposState.error}
          />
        </motion.div> */}

        {/* ── Recent Activity ─────────────────────────────────────── */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10"
        >
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-[#3a3a4e] tracking-widest uppercase">Recent Activity</p>
            <a
              href="https://github.com/suriyamanoharan73"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#2a2a3a] hover:text-indigo-400 transition-colors flex items-center gap-1"
            >
              GitHub profile <ExternalLink size={10} />
            </a>
          </div>

          <div className="bg-white/[0.015] border border-white/5 rounded-2xl p-3">
            <ActivityFeed
              events={activityState.data?.events ?? null}
              loading={activityState.loading}
              error={activityState.error}
            />
          </div>
        </motion.div> */}

      </div>
    </section>
  );
}
