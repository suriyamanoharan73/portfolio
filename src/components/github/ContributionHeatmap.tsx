import { useState, useMemo, useRef } from 'react';
import type { GithubContributions } from '../../types/github';
import { HeatmapSkeleton } from './Skeleton';

const LEVEL_COLORS = [
  'bg-white/[0.04]',
  'bg-indigo-500/20',
  'bg-indigo-500/40',
  'bg-indigo-500/65',
  'bg-indigo-500',
];

const DAYS = ['', 'Mon', '', 'Wed', '', 'Fri', ''];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatDate(dateStr: string): string {
  const d = new Date(`${dateStr}T12:00:00`);
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

interface Tooltip { x: number; y: number; text: string }

interface Props {
  data: GithubContributions | null;
  loading: boolean;
  error: string | null;
  year: number;
  onYearChange: (year: number) => void;
}

export default function ContributionHeatmap({ data, loading, error, year, onYearChange }: Props) {
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const currentYear = new Date().getFullYear();
  const availableYears = useMemo(
    () => Array.from({ length: currentYear - 2022 }, (_, i) => currentYear - i),
    [currentYear],
  );

  // Precompute grid: for each week, map dayOfWeek → day data
  const grid = useMemo(() => {
    if (!data) return [];
    return data.weeks.map(week => {
      const byDow = new Map<number, { date: string; count: number; level: number }>();
      week.days.forEach(d => {
        const dow = new Date(`${d.date}T12:00:00`).getDay();
        byDow.set(dow, d);
      });
      return byDow;
    });
  }, [data]);

  // Month label positions
  const monthLabels = useMemo(() => {
    if (!data) return [];
    const labels: { label: string; col: number }[] = [];
    let lastMonth = -1;
    data.weeks.forEach((week, col) => {
      for (const day of week.days) {
        const m = new Date(`${day.date}T12:00:00`).getMonth();
        if (m !== lastMonth) {
          lastMonth = m;
          labels.push({ label: MONTHS[m], col });
          break;
        }
      }
    });
    return labels;
  }, [data]);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const target = e.target as HTMLElement;
    const cell = target.closest('[data-date]') as HTMLElement | null;
    if (!cell || !gridRef.current) { setTooltip(null); return; }

    const date = cell.dataset['date']!;
    const count = parseInt(cell.dataset['count'] ?? '0', 10);
    const rect = cell.getBoundingClientRect();
    const containerRect = gridRef.current.getBoundingClientRect();

    setTooltip({
      x: rect.left - containerRect.left + rect.width / 2,
      y: rect.top - containerRect.top - 8,
      text: `${formatDate(date)} — ${count} contribution${count !== 1 ? 's' : ''}`,
    });
  }

  return (
    <div className="space-y-3">
      {/* Year selector */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-[#3a3a4e] tracking-widest uppercase">Contribution activity</p>
        <div className="flex gap-1">
          {availableYears.map(y => (
            <button
              key={y}
              onClick={() => onYearChange(y)}
              className={`text-[11px] px-2 py-0.5 rounded transition-colors ${
                y === year
                  ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30'
                  : 'text-[#3a3a4e] hover:text-[#6b6b7e] border border-transparent'
              }`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-4 overflow-hidden">
        {loading ? (
          <HeatmapSkeleton />
        ) : error ? (
          <div className="flex items-center justify-center h-28 text-xs text-[#3a3a4e]">
            Contribution data unavailable
          </div>
        ) : data ? (
          <div className="overflow-x-auto scrollbar-hide">
            <div className="min-w-max select-none">
              {/* Month labels */}
              <div className="flex mb-1" style={{ paddingLeft: '24px' }}>
                <div className="relative h-4 flex-1">
                  {monthLabels.map(({ label, col }) => (
                    <span
                      key={col}
                      className="absolute text-[9px] text-[#2a2a3a]"
                      style={{ left: col * 14 }}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Grid row */}
              <div className="flex gap-1" ref={gridRef}>
                {/* Weekday labels */}
                <div className="flex flex-col gap-1 mr-1" style={{ width: '20px' }}>
                  {DAYS.map((label, i) => (
                    <span
                      key={i}
                      className="text-[9px] text-[#2a2a3a] leading-[10px]"
                      style={{ height: '10px' }}
                    >
                      {label}
                    </span>
                  ))}
                </div>

                {/* Week columns with event delegation */}
                <div
                  className="flex gap-1 relative"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={() => setTooltip(null)}
                >
                  {grid.map((weekMap, colIdx) => (
                    <div key={colIdx} className="flex flex-col gap-1">
                      {[0, 1, 2, 3, 4, 5, 6].map(dow => {
                        const day = weekMap.get(dow);
                        if (!day) {
                          return <div key={dow} style={{ width: '10px', height: '10px' }} />;
                        }
                        return (
                          <div
                            key={dow}
                            data-date={day.date}
                            data-count={day.count}
                            className={`rounded-sm cursor-pointer transition-opacity hover:opacity-80 ${LEVEL_COLORS[day.level]}`}
                            style={{ width: '10px', height: '10px' }}
                          />
                        );
                      })}
                    </div>
                  ))}

                  {/* Tooltip */}
                  {tooltip && (
                    <div
                      className="absolute z-10 pointer-events-none whitespace-nowrap bg-[#0d0d14] border border-white/10 rounded-lg px-2.5 py-1.5 text-[11px] text-white shadow-xl"
                      style={{
                        left: tooltip.x,
                        top: tooltip.y,
                        transform: 'translate(-50%, -100%)',
                      }}
                    >
                      {tooltip.text}
                    </div>
                  )}
                </div>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-1.5 mt-3 justify-end">
                <span className="text-[9px] text-[#2a2a3a]">Less</span>
                {LEVEL_COLORS.map((cls, i) => (
                  <div key={i} className={`rounded-sm ${cls}`} style={{ width: '10px', height: '10px' }} />
                ))}
                <span className="text-[9px] text-[#2a2a3a]">More</span>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
