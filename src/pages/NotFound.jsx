import { ArrowLeft, Compass } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { logoSrc } from '../components/Logo'
import { Button, EmptyState } from '../components/ui'

export default function NotFound({ inPortal }) {
  const navigate = useNavigate()
  if (inPortal)
    return (
      <EmptyState
        icon={Compass}
        title="This page isn’t on the map"
        message="The link may be outdated. Use the sidebar to continue."
        action={<Button icon={ArrowLeft} onClick={() => navigate(-1)}>Go back</Button>}
      />
    )
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-navy-950 px-6 text-center text-white">
      <img src={logoSrc} alt="" className="w-32 opacity-90" />
      <p className="gold-text mt-6 text-7xl font-extrabold">404</p>
      <h1 className="mt-3 text-2xl font-bold">Even warriors take a wrong turn</h1>
      <p className="mt-2 max-w-sm text-slate-400">The page you’re looking for doesn’t exist or has moved.</p>
      <Button variant="gold" className="mt-8" icon={ArrowLeft} onClick={() => navigate('/')}>
        Back to home
      </Button>
    </div>
  )
}
