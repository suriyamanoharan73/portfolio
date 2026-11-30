import { GitCommit, GitPullRequest, AlertCircle, Star, GitFork, Zap, Code2, Activity } from 'lucide-react';
import type { ActivityEvent } from '../../types/github';
import { ActivitySkeleton } from './Skeleton';

function eventIcon(type: string) {
  const cls = 'shrink-0';
  switch (type) {
    case 'PushEvent': return <Code2 size={14} className={cls} />;
    case 'CreateEvent': return <Zap size={14} className={cls} />;
    case 'PullRequestEvent': return <GitPullRequest size={14} className={cls} />;
    case 'IssuesEvent':
    case 'IssueCommentEvent': return <AlertCircle size={14} className={cls} />;
    case 'WatchEvent': return <Star size={14} className={cls} />;
    case 'ForkEvent': return <GitFork size={14} className={cls} />;
    case 'DeleteEvent':
    case 'ReleaseEvent': return <GitCommit size={14} className={cls} />;
    default: return <Activity size={14} className={cls} />;
  }
}

function relativeTime(dateStr: string): string {
  const secs = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (secs < 60) return `${secs}s ago`;
  if (secs < 3600) return `${Math.floor(secs / 60)}m ago`;
  if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
  if (secs < 2592000) return `${Math.floor(secs / 86400)}d ago`;
  return `${Math.floor(secs / 2592000)}mo ago`;
}

interface Props {
  events: ActivityEvent[] | null;
  loading: boolean;
  error: string | null;
}

export default function ActivityFeed({ events, loading, error }: Props) {
  if (loading) return <ActivitySkeleton />;

  if (error || !events || events.length === 0) {
    return (
      <div className="py-6 text-center text-xs text-[#2a2a3a]">
        No recent public activity
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {events.slice(0, 10).map(event => (
        <div
          key={event.id}
          className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-white/[0.02] transition-colors group"
        >
          <div className="w-7 h-7 rounded-lg bg-white/[0.03] border border-white/5 flex items-center justify-center text-[#3a3a4e] group-hover:text-indigo-400 group-hover:border-indigo-500/20 transition-colors flex-shrink-0">
            {eventIcon(event.type)}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-[12px] text-[#6b6b7e] truncate">
              <span className="text-[#4a4a5e]">{event.detail}</span>
              {' · '}
              <a
                href={event.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#3a3a4e] hover:text-indigo-400 transition-colors"
              >
                {event.repoName.split('/')[1] ?? event.repoName}
              </a>
            </p>
          </div>

          <span className="text-[10px] text-[#2a2a3a] tabular-nums flex-shrink-0">
            {relativeTime(event.createdAt)}
          </span>
        </div>
      ))}
    </div>
  );
}
