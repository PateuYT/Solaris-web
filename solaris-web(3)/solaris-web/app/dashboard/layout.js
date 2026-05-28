import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase-server'
import Sidebar from '@/components/Sidebar'
import Topbar from '@/components/Topbar'

export default async function DashboardLayout({ children }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/auth')

  const username = user.user_metadata?.username
    || user.user_metadata?.full_name
    || user.email?.split('@')[0]
    || 'User'

  return (
    <div className="flex h-screen bg-bg overflow-hidden">
      <div className="fixed w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{ background:'radial-gradient(circle,rgba(124,92,219,.12) 0%,transparent 65%)', top:'-200px', right:'-150px' }} />
      <div className="fixed w-[400px] h-[400px] rounded-full pointer-events-none z-0"
        style={{ background:'radial-gradient(circle,rgba(91,63,181,.09) 0%,transparent 65%)', bottom:'-100px', left:'-100px' }} />
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden z-10">
        <Topbar username={username} />
        <main className="flex-1 overflow-y-auto p-7">{children}</main>
      </div>
    </div>
  )
}
