'use client'
import { usePathname } from 'next/navigation'

const titles = {
  '/dashboard':          'dashboard',
  '/dashboard/licenses': 'licenses',
  '/dashboard/redeem':   'redeem',
  '/dashboard/products': 'products',
}

export default function Topbar({ username }) {
  const pathname = usePathname()
  const page     = titles[pathname] || 'dashboard'

  return (
    <header className="h-14 flex-shrink-0 flex items-center justify-between px-7 border-b border-border z-10"
      style={{ background:'rgba(14,12,26,0.85)', backdropFilter:'blur(20px)' }}>
      <div className="text-xs font-mono text-muted">
        solaris / <span className="text-p1 font-medium">{page}</span>
      </div>
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-mono text-muted2"
          style={{ background:'#141228' }}>
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
          API Online
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-mono text-muted2"
          style={{ background:'#141228' }}>
          <i className="ti ti-user text-p2 text-sm" />
          {username}
        </div>
      </div>
    </header>
  )
}
