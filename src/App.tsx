import React from 'react'
import Header from '@/components/Header'
import Lane from '@/components/Lane'
import { PROJECTS } from '@/data/projects'

export default function App() {
  return (
    <div className="min-h-screen w-full bg-neutral-100 text-slate-900">
      <Header />
      <div className="mx-auto my-4 w-full max-w-md">
        {PROJECTS.map(p => <Lane key={p.id} project={p} />)}
        <div className="mx-4 mt-4 rounded-xl bg-white p-3 text-center text-xs text-slate-500 ring-1 ring-black/5">
          Tip: Toggle each lane between <b>Content</b> and <b>Summary</b> views, or turn<b> Auto</b> on/off.
        </div>
      </div>
    </div>
  )
}
