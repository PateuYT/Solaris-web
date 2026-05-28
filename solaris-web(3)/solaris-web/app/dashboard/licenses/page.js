import { createClient } from '@/lib/supabase-server'
import Link from 'next/link'

export default async function LicensesPage() {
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
    licenses = data || []
  }

  const active  = licenses.filter(l => l.status === 'active')
  const expired = licenses.filter(l => l.status === 'expired')

  return (
    <div className="animate-fade-up">
      <div className="flex gap-3 mb-6">
        <Pill label="Active"  count={active.length}   color="#4ade80" />
        <Pill label="Expired" count={expired.length}  color="#f87171" />
        <Pill label="Total"   count={licenses.length} color="#b69fff" />
      </div>

      <Section title="active licenses">
        {active.length === 0
          ? <Empty><Link href="/dashboard/products" className="text-p1 hover:underline">Browse products →</Link></Empty>
          : active.map(l => <LicenseRow key={l.id} license={l} />)
        }
      </Section>

      {expired.length > 0 && (
        <Section title="expired licenses" className="mt-6">
          {expired.map(l => <LicenseRow key={l.id} license={l} />)}
        </Section>
      )}
    </div>
  )
}

function Pill({ label, count, color }) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-s1 text-xs font-mono" style={{ color }}>
      <span className="w-1.5 h-1.5 rounded-full" style={{ background:color }} />
      {count} {label}
    </div>
  )
}

function Section({ title, children, className='' }) {
  return (
    <div className={className}>
      <div className="text-[11px] tracking-[2.5px] text-muted font-mono uppercase mb-3">{title}</div>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  )
}

function Empty({ children }) {
  return (
    <div className="bg-s1 border border-border rounded-xl p-5 text-center text-muted text-sm font-mono">
      No licenses yet. {children}
    </div>
  )
}

function LicenseRow({ license }) {
  const isLifetime = license.status === 'active' && !license.expires_at
  const key = isLifetime ? 'lifetime' : license.status
  const styles = {
    active:   { bg:'rgba(74,222,128,.1)',   text:'#4ade80', border:'rgba(74,222,128,.2)',   label:'Active'   },
    lifetime: { bg:'rgba(155,126,248,.1)',  text:'#b69fff', border:'rgba(155,126,248,.2)',  label:'Lifetime' },
    expired:  { bg:'rgba(248,113,113,.08)', text:'#f87171', border:'rgba(248,113,113,.15)', label:'Expired'  },
  }
  const s      = styles[key] || styles.expired
  const durMap = { '7day':'7-Day', '31day':'31-Day', lifetime:'Lifetime' }
  const expiry = isLifetime ? 'Never'
    : license.expires_at
      ? new Date(license.expires_at).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' })
      : '—'

  return (
    <div className="bg-s1 border border-border rounded-xl px-4 py-3.5 flex items-center gap-3.5 transition-all hover:border-border2 hover:bg-s2">
      <span className="font-mono text-xs text-p2 flex-1 tracking-wide">{license.key}</span>
      <span className="text-sm font-semibold text-white min-w-[150px]">{license.products?.name}</span>
      <span className="px-3 py-1 rounded-full text-[10px] font-bold tracking-wider font-mono uppercase"
        style={{ background:s.bg, color:s.text, border:`1px solid ${s.border}` }}>
        {durMap[license.duration_type] || license.duration_type}
      </span>
      <span className="text-xs text-muted font-mono min-w-[120px] text-right">{expiry}</span>
    </div>
  )
}
