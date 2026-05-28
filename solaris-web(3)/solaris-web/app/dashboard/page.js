import { createClient } from '@/lib/supabase-server'
import Link from 'next/link'

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const discordId = user.user_metadata?.sub || user.id
  const { data: dbUser } = await supabase
    .from('users').select('id').eq('discord_id', discordId).single()

  let licenses = []
  if (dbUser) {
    await supabase.from('license_keys')
      .update({ status: 'expired' })
      .eq('user_id', dbUser.id).eq('status', 'active')
      .lt('expires_at', new Date().toISOString())

    const { data } = await supabase
      .from('license_keys')
      .select('*, products(name)')
      .eq('user_id', dbUser.id)
      .order('activated_at', { ascending: false })
      .limit(5)
    licenses = data || []
  }

  const activeCount = licenses.filter(l => l.status === 'active').length
  const nextExpiry  = licenses
    .filter(l => l.status === 'active' && l.expires_at)
    .sort((a,b) => new Date(a.expires_at) - new Date(b.expires_at))[0]

  return (
    <div className="animate-fade-up">
      <div className="grid grid-cols-3 gap-3.5 mb-7">
        <StatCard icon="ti-shield-check" value={activeCount} label="active licenses" />
        <StatCard icon="ti-clock" value={nextExpiry ? daysLeft(nextExpiry.expires_at)+'d' : '—'} label="next expiry" color="text-green-400" />
        <StatCard icon="ti-user-check" value="ACTIVE" label="account status" color="text-orange-400" small />
      </div>

      <div className="flex items-center justify-between mb-4">
        <span className="text-[11px] tracking-[2.5px] text-muted font-mono uppercase">recent licenses</span>
        <Link href="/dashboard/licenses" className="text-xs text-p1 font-mono hover:underline">view all →</Link>
      </div>

      <div className="flex flex-col gap-2">
        {licenses.length === 0 && (
          <div className="bg-s1 border border-border rounded-xl p-5 text-center text-muted text-sm font-mono">
            No licenses yet. <Link href="/dashboard/products" className="text-p1 hover:underline">Browse products →</Link>
          </div>
        )}
        {licenses.map(l => <LicenseRow key={l.id} license={l} />)}
      </div>
    </div>
  )
}

function StatCard({ icon, value, label, color='text-p1', small=false }) {
  return (
    <div className="bg-s1 border border-border rounded-2xl p-5 relative overflow-hidden hover:border-border2 transition-all hover:-translate-y-0.5">
      <div className="absolute top-0 left-0 right-0 h-0.5"
        style={{ background:'linear-gradient(90deg,#5b3fb5,#9b7ef8,#b69fff)' }} />
      <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg text-p2 mb-3.5"
        style={{ background:'rgba(155,126,248,.1)', border:'1px solid rgba(155,126,248,.15)' }}>
        <i className={`ti ${icon}`} />
      </div>
      <div className={`font-extrabold leading-none ${color} ${small ? 'text-lg pt-1.5' : 'text-3xl'}`}>{value}</div>
      <div className="text-xs text-muted2 font-mono mt-1.5 tracking-wide">{label}</div>
    </div>
  )
}

function LicenseRow({ license }) {
  const isLifetime = license.status === 'active' && !license.expires_at
  const key        = isLifetime ? 'lifetime' : license.status
  const styles = {
    active:   { bg:'rgba(74,222,128,.1)',   text:'#4ade80', border:'rgba(74,222,128,.2)'   },
    lifetime: { bg:'rgba(155,126,248,.1)',  text:'#b69fff', border:'rgba(155,126,248,.2)'  },
    expired:  { bg:'rgba(248,113,113,.08)', text:'#f87171', border:'rgba(248,113,113,.15)' },
  }
  const s = styles[key] || styles.expired
  const label  = isLifetime ? 'Lifetime' : license.duration_type === '7day' ? '7-Day' : '31-Day'
  const expiry = isLifetime ? 'never'
    : license.expires_at
      ? new Date(license.expires_at).toLocaleDateString('en-GB', { day:'numeric', month:'short', year:'numeric' })
      : '—'

  return (
    <div className="bg-s1 border border-border rounded-xl px-4 py-3.5 flex items-center gap-3.5 transition-all hover:border-border2 hover:bg-s2">
      <span className="font-mono text-xs text-p2 flex-1 tracking-wide">{license.key}</span>
      <span className="text-sm font-semibold text-white min-w-[140px]">{license.products?.name}</span>
      <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider font-mono uppercase"
        style={{ background:s.bg, color:s.text, border:`1px solid ${s.border}` }}>{label}</span>
      <span className="text-xs text-muted font-mono min-w-[90px] text-right">{expiry}</span>
    </div>
  )
}

function daysLeft(dateStr) {
  return Math.max(0, Math.ceil((new Date(dateStr) - new Date()) / 86400000))
}
