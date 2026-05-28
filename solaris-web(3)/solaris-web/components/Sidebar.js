'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase-client'
import SolarisLogo from './SolarisLogo'

const nav = [
  { href:'/dashboard',          icon:'ti-layout-dashboard', label:'Dashboard'    },
  { href:'/dashboard/licenses', icon:'ti-shield-check',     label:'My Licenses'  },
  { href:'/dashboard/redeem',   icon:'ti-key',              label:'Redeem Key'   },
  { href:'/dashboard/products', icon:'ti-shopping-bag',     label:'Products'     },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router   = useRouter()
  const supabase = createClient()

  async function logout() {
    await supabase.auth.signOut()
    router.push('/auth')
  }

  return (
    <aside className="w-[240px] flex-shrink-0 flex flex-col z-10 border-r border-border"
      style={{ background:'rgba(14,12,26,0.92)', backdropFilter:'blur(20px)' }}>

      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-border">
        <SolarisLogo size={36} />
        <div>
          <div className="text-xl font-black tracking-wide"
            style={{ background:'linear-gradient(135deg,#e0d4ff,#9b7ef8)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
            Solaris
          </div>
          <div className="text-[10px] text-muted font-mono mt-0.5">v1.0.0</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 pt-4">
        <div className="text-[10px] tracking-[2px] text-muted font-mono px-2 pb-2 uppercase">Menu</div>
        {nav.map(item => {
          const active = pathname === item.href
          return (
            <Link key={item.href} href={item.href}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium mb-1 transition-all relative"
              style={{
                color:      active ? '#b69fff' : '#9088b8',
                background: active ? 'rgba(155,126,248,.1)' : 'transparent',
                border:     active ? '1px solid rgba(155,126,248,.15)' : '1px solid transparent',
              }}>
              {active && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-[60%] rounded-r"
                  style={{ background:'linear-gradient(180deg,#b69fff,#7c5cdb)' }} />
              )}
              <i className={`ti ${item.icon} text-lg w-5`} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-border">
        <button onClick={logout}
          className="w-full flex items-center gap-2.5 px-3 py-3 rounded-xl transition-all hover:border-border2 group"
          style={{ background:'#141228', border:'1px solid #251f45' }}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background:'linear-gradient(135deg,#5b3fb5,#9b7ef8)' }}>S</div>
          <div className="flex-1 text-left">
            <div className="text-xs font-semibold text-white">My Account</div>
            <div className="text-[10px] text-muted font-mono">// member</div>
          </div>
          <i className="ti ti-logout text-muted group-hover:text-red-400 transition-colors" />
        </button>
      </div>
    </aside>
  )
}
