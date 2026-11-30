import { Suspense, useEffect, useState } from 'react'
import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'
import { ConfirmDialog } from '../components/Modal'
import { useApp } from '../context/AppContext'

/** Shared shell for the student and admin portals: fixed sidebar on desktop, drawer on mobile. */
export default function DashboardLayout({ role, items, base, roleLabel, avatarSrc, displayName }) {
  const { user, logout, toast } = useApp()
  const [open, setOpen] = useState(false)
  const [confirmLogout, setConfirmLogout] = useState(false)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0 })
    setOpen(false)
  }, [pathname])

  if (!user) return <Navigate to="/login" replace state={{ from: pathname }} />
  if (user.role !== role) return <Navigate to={user.role === 'admin' ? '/admin' : '/student'} replace />

  const shownUser = { ...user, name: displayName || user.name }
  const current = [...items].sort((a, b) => b.to.length - a.to.length).find((i) => (i.end ? pathname === i.to : pathname.startsWith(i.to)))

  const doLogout = () => {
    setConfirmLogout(false)
    logout()
    toast('You have been signed out securely.', 'info', 'Signed out')
    navigate('/login')
  }

  return (
    <div className="min-h-dvh bg-surface">
      <Sidebar items={items} open={open} onClose={() => setOpen(false)} onLogout={() => setConfirmLogout(true)} user={shownUser} roleLabel={roleLabel} avatarSrc={avatarSrc} />
      <div className="lg:pl-[280px]">
        <Topbar user={shownUser} items={items} base={base} title={current?.label || 'Dashboard'} onMenu={() => setOpen(true)} onLogout={() => setConfirmLogout(true)} avatarSrc={avatarSrc} />
        <main key={pathname} className="animate-fade-up mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center"><span className="size-10 animate-spin rounded-full border-4 border-royal-100 border-t-royal-600" aria-label="Loading" /></div>}>
            <Outlet />
          </Suspense>
        </main>
      </div>
      <ConfirmDialog
        open={confirmLogout}
        onClose={() => setConfirmLogout(false)}
        onConfirm={doLogout}
        title="Log out of the portal?"
        message="You will need to sign in again to access your dashboard."
        confirmLabel="Logout"
        tone="navy"
      />
    </div>
  )
}
