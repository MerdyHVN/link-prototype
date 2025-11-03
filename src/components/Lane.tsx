import React, { useEffect, useMemo, useState } from 'react'
import { CalendarDays, ChevronRight, Gauge, ListTodo, RefreshCcw } from 'lucide-react'
import { Project } from '@/types/project'
import { daysLeft } from '@/lib/date'

type ViewMode = 'content' | 'summary'

const Lane: React.FC<{ project: Project }> = ({ project }) => {
  const [mode, setMode] = useState<ViewMode>('content')
  const [auto, setAuto] = useState(true)

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => setMode(m => (m === 'content' ? 'summary' : 'content')), 10000)
    return () => clearInterval(id)
  }, [auto])

  const dleft = useMemo(() => daysLeft(project.deadline), [project.deadline])

  return (
    <section className={`mx-4 my-3 rounded-2xl bg-gradient-to-br ${project.color.bg} p-3 shadow-sm`}>
      {/* Header Row */}
      <div className="mb-2 flex items-center justify-between">
        <h3 className={`text-base font-semibold ${project.color.text}`}>{project.title}</h3>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMode(m => (m === 'content' ? 'summary' : 'content'))}
            className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-1 text-xs font-medium text-slate-700 ring-1 ring-black/5 backdrop-blur hover:bg-white"
            title="Toggle view"
          >
            <RefreshCcw className="h-3.5 w-3.5" />
            {mode === 'content' ? 'Summary' : 'Content'}
          </button>
          <label className="ml-2 flex items-center gap-1 text-[11px] text-slate-600">
            <input type="checkbox" className="accent-slate-700" checked={auto} onChange={e => setAuto(e.target.checked)} />
            Auto
          </label>
        </div>
      </div>

      {/* Body */}
      <div className="overflow-hidden">
        {mode === 'content' ? (
          <div className="flex snap-x gap-3 overflow-x-auto pb-2 pt-1">
            {project.posts.map(p => (
              <div
                key={p.id}
                className={`snap-start rounded-xl ${project.color.tint} ${project.color.border} min-w-[240px] max-w-[260px] flex-1 border px-3 py-3 shadow-sm transition hover:shadow`}
              >
                <div className="mb-2 flex items-center gap-2 text-slate-700">
                  <div className="grid h-8 w-8 place-items-center rounded-full bg-white/70 ring-1 ring-black/5">
                    <span className="text-base">{p.avatar}</span>
                  </div>
                  <div className="text-sm font-medium">{p.user}</div>
                </div>
                <p className="text-sm text-slate-700/90">{p.text}</p>
                <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
                  <button className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-1 ring-1 ring-black/5 hover:bg-white">
                    <ListTodo className="h-3.5 w-3.5" />
                    Open
                  </button>
                  <button className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-1 ring-1 ring-black/5 hover:bg-white">
                    <ChevronRight className="h-3.5 w-3.5" />
                    Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className={`grid grid-cols-1 gap-3 rounded-xl ${project.color.tint} ${project.color.border} border p-3 md:grid-cols-3`}>
            {/* Progress */}
            <div className="flex items-center gap-3 rounded-lg bg-white/70 p-3 ring-1 ring-black/5">
              <div className="relative grid h-12 w-12 place-items-center">
                <svg viewBox="0 0 36 36" className="h-12 w-12">
                  <path className="text-slate-300" stroke="currentColor" strokeWidth="4" fill="none" d="M18 2a16 16 0 1 1 0 32 16 16 0 0 1 0-32" />
                  <path className="text-slate-700" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" strokeDasharray={`${Math.round(project.progress * 100)}, 100`} d="M18 2a16 16 0 1 1 0 32 16 16 0 0 1 0-32" />
                </svg>
                <div className="absolute inset-0 grid place-items-center text-xs font-semibold text-slate-800">{Math.round(project.progress * 100)}%</div>
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">Progress</div>
                <div className="mt-1 h-2 w-36 overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full rounded-full" style={{ width: `${project.progress * 100}%`, backgroundColor: project.color.accent }} />
                </div>
              </div>
            </div>

            {/* What's next */}
            <div className="flex items-center gap-3 rounded-lg bg-white/70 p-3 ring-1 ring-black/5">
              <Gauge className="h-6 w-6 text-slate-700" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">What's Next</div>
                <div className="text-sm text-slate-800">{project.next}</div>
              </div>
            </div>

            {/* Deadline */}
            <div className="flex items-center gap-3 rounded-lg bg-white/70 p-3 ring-1 ring-black/5">
              <CalendarDays className="h-6 w-6 text-slate-700" />
              <div>
                <div className="text-xs font-semibold uppercase tracking-wide text-slate-600">Deadline</div>
                <div className="text-sm text-slate-800">
                  {dleft !== null ? <span>{dleft} day{dleft === 1 ? '' : 's'} left</span> : <span className="italic text-slate-500">No date set</span>}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Lane
