import React from 'react'
import { PanelsTopLeft, User } from 'lucide-react'

const Header: React.FC = () => {
  return (
    <div className="sticky top-0 z-20 w-full bg-slate-900 text-white">
      <div className="mx-auto flex max-w-md items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-slate-800 ring-1 ring-white/15">
            <PanelsTopLeft className="h-4 w-4 opacity-80" />
          </div>
          <div className="text-lg font-semibold tracking-wide">Link</div>
        </div>
        <button className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 ring-1 ring-white/15">
          <User className="h-5 w-5" />
        </button>
      </div>
    </div>
  )
}

export default Header
