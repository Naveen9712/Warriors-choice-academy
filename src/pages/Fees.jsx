import { useState } from 'react'
import { Building2, CalendarClock, CheckCircle2, Copy, CreditCard, Download, IndianRupee, Lock, Receipt, Smartphone, Wallet } from 'lucide-react'
import DashboardCard from '../components/DashboardCard'
import { Donut } from '../components/Charts'
import { logoSrc } from '../components/Logo'
import Modal from '../components/Modal'
import { Badge, Button, Field, PageHeader, ProgressBar, ResponsiveTable, SectionCard, statusTone } from '../components/ui'
import { useApp } from '../context/AppContext'
import { academy, formatDate, formatINR } from '../data/mockData'
import { cn, daysUntil } from '../lib/utils'

// ── Receipt ──────────────────────────────────────────────────
function receiptHtml(p, profile) {
  return `<!doctype html><html><head><meta charset="utf-8"><title>${p.receipt}</title><style>body{font-family:Arial,sans-serif;color:#0a1630;max-width:640px;margin:40px auto;padding:0 20px}h1{font-size:20px;margin:0}table{width:100%;border-collapse:collapse;margin-top:24px}td{padding:10px 0;border-bottom:1px solid #e2e8f0}td:last-child{text-align:right;font-weight:600}.total{font-size:22px;color:#1f4fd6}.muted{color:#64748b;font-size:13px}</style></head><body>
<h1>Warrior's Choice Academy</h1><p class="muted">${academy.address}<br>${academy.phone} · ${academy.email}</p>
<h2>Fee Receipt ${p.receipt}</h2>
<table><tr><td>Student</td><td>${profile.name} (${profile.id})</td></tr><tr><td>Programme</td><td>${profile.program}</td></tr><tr><td>Towards</td><td>${p.label}</td></tr><tr><td>Payment date</td><td>${formatDate(p.date)}</td></tr><tr><td>Mode</td><td>${p.mode}</td></tr><tr><td>Transaction ID</td><td>${p.txn}</td></tr><tr><td>Amount paid</td><td class="total">Rs. ${Number(p.amount).toLocaleString('en-IN')}</td></tr></table>
<p class="muted">This is a computer-generated receipt from the prototype portal.</p></body></html>`
}

function ReceiptModal({ payment, onClose }) {
  const { profile, toast } = useApp()
  if (!payment) return null
  const download = () => {
    try {
      const blob = new Blob([receiptHtml(payment, profile)], { type: 'text/html' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${payment.receipt}.html`
      document.body.appendChild(a)
      a.click()
      a.remove()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
      toast(`${payment.receipt}.html saved.`, 'success', 'Receipt downloaded')
    } catch {
      toast('Your browser blocked the download.', 'error')
    }
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(payment.receipt)
      toast('Receipt number copied.', 'success')
    } catch {
      toast(`Receipt no. ${payment.receipt}`, 'info')
    }
  }
  return (
    <Modal open onClose={onClose} title="Fee receipt" icon={Receipt} size="md" footer={<><Button variant="outline" icon={Copy} onClick={copy}>Copy receipt no.</Button><Button icon={Download} onClick={download}>Download receipt</Button></>}>
      <div className="overflow-hidden rounded-2xl border border-slate-200">
        <div className="flex items-center gap-3 bg-navy-900 p-4 text-white">
          <img src={logoSrc} alt="" className="size-12" />
          <div className="min-w-0">
            <p className="font-display font-bold tracking-wide">WARRIOR’S CHOICE ACADEMY</p>
            <p className="truncate text-xs text-slate-400">{academy.address}</p>
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Receipt no.</p>
            <p className="font-mono text-sm font-bold text-navy-900">{payment.receipt}</p>
          </div>
          <dl className="mt-4 divide-y divide-slate-100 text-sm">
            {[['Student', `${profile.name} · ${profile.id}`], ['Programme', profile.program], ['Towards', payment.label], ['Date', formatDate(payment.date)], ['Mode', payment.mode], ['Transaction ID', payment.txn]].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5"><dt className="text-slate-500">{k}</dt><dd className="text-right font-medium text-navy-900">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-50 px-4 py-3">
            <span className="flex items-center gap-2 text-sm font-semibold text-emerald-700"><CheckCircle2 className="size-4" /> Amount paid</span>
            <span className="text-xl font-extrabold text-emerald-700">{formatINR(payment.amount)}</span>
          </div>
        </div>
      </div>
    </Modal>
  )
}

// ── Mock payment ─────────────────────────────────────────────
const methods = [
  { id: 'UPI', icon: Smartphone, label: 'UPI', hint: 'GPay, PhonePe, Paytm' },
  { id: 'Card', icon: CreditCard, label: 'Card', hint: 'Debit / credit card' },
  { id: 'Net Banking', icon: Building2, label: 'Net banking', hint: 'All major banks' },
]

function PayModal({ instalment, onClose }) {
  const { setInstalments, setPayments, toast } = useApp()
  const [method, setMethod] = useState('UPI')
  const [upi, setUpi] = useState('aarav@okhdfcbank')
  const [card, setCard] = useState('')
  const [bank, setBank] = useState('HDFC Bank')
  const [error, setError] = useState('')
  const [stage, setStage] = useState('form') // form | processing | done
  const [done, setDone] = useState(null)

  if (!instalment) return null

  const pay = () => {
    if (method === 'UPI' && !/^[\w.-]{2,}@[a-z]{2,}$/i.test(upi.trim())) return setError('Enter a valid UPI ID, e.g. name@okhdfcbank')
    if (method === 'Card' && card.replace(/\D/g, '').length !== 16) return setError('Enter a 16-digit card number.')
    setError('')
    setStage('processing')
    setTimeout(() => {
      const stamp = new Date()
      const p = {
        id: `P-${stamp.getTime()}`,
        txn: `TXN${stamp.toISOString().replace(/\D/g, '').slice(2, 12)}`,
        receipt: `WCA-RC-${stamp.getFullYear()}-${String(Math.floor(1000 + Math.random() * 8999))}`,
        date: stamp.toISOString().slice(0, 10),
        amount: instalment.amount,
        mode: method === 'Card' ? 'Debit Card' : method,
        label: instalment.label,
        status: 'Success',
      }
      setPayments((ps) => [p, ...ps])
      setInstalments((is) => is.map((i) => (i.id === instalment.id ? { ...i, status: 'Paid' } : i)))
      setDone(p)
      setStage('done')
      toast(`${formatINR(instalment.amount)} received for ${instalment.label}.`, 'success', 'Payment successful')
    }, 1800)
  }

  return (
    <Modal open onClose={stage === 'processing' ? undefined : onClose} title={stage === 'done' ? 'Payment successful' : `Pay ${instalment.label}`} subtitle={stage === 'form' ? 'Demo checkout — no money is charged.' : undefined} icon={Wallet} size="md"
      footer={stage === 'form' && <><Button variant="outline" onClick={onClose}>Cancel</Button><Button variant="gold" icon={Lock} onClick={pay}>Pay {formatINR(instalment.amount)}</Button></>}>
      {stage === 'form' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between rounded-2xl bg-navy-900 p-4 text-white">
            <div><p className="text-xs text-slate-400">Amount due</p><p className="text-2xl font-extrabold">{formatINR(instalment.amount)}</p></div>
            <div className="text-right"><p className="text-xs text-slate-400">Due date</p><p className="font-semibold">{formatDate(instalment.due)}</p></div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {methods.map((m) => (
              <button key={m.id} onClick={() => { setMethod(m.id); setError('') }} className={cn('flex cursor-pointer flex-col items-center gap-1.5 rounded-2xl border-2 p-3 text-center transition', method === m.id ? 'border-royal-500 bg-royal-50' : 'border-slate-200 hover:border-slate-300')}>
                <m.icon className={cn('size-5', method === m.id ? 'text-royal-600' : 'text-slate-500')} />
                <span className="text-sm font-bold text-navy-900">{m.label}</span>
                <span className="hidden text-[11px] text-slate-500 sm:block">{m.hint}</span>
              </button>
            ))}
          </div>
          {method === 'UPI' && <Field label="UPI ID" error={error}><input className={cn('input', error && 'input-error')} value={upi} onChange={(e) => setUpi(e.target.value)} /></Field>}
          {method === 'Card' && (
            <Field label="Card number" error={error} hint="Use any 16 digits — this is a demo">
              <input className={cn('input font-mono tracking-wider', error && 'input-error')} inputMode="numeric" value={card} placeholder="4111 1111 1111 1111"
                onChange={(e) => setCard(e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '))} />
            </Field>
          )}
          {method === 'Net Banking' && (
            <Field label="Bank">
              <select className="input h-11" value={bank} onChange={(e) => setBank(e.target.value)}>
                {['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak Mahindra Bank'].map((b) => <option key={b}>{b}</option>)}
              </select>
            </Field>
          )}
          <p className="flex items-center gap-2 text-xs text-slate-500"><Lock className="size-3.5" /> Secured checkout · receipt issued instantly</p>
        </div>
      )}
      {stage === 'processing' && (
        <div className="flex flex-col items-center py-10 text-center">
          <span className="size-14 animate-spin rounded-full border-4 border-royal-100 border-t-royal-600" />
          <p className="mt-5 font-bold text-navy-900">Processing payment…</p>
          <p className="text-sm text-slate-500">Please don’t close this window.</p>
        </div>
      )}
      {stage === 'done' && done && (
        <div className="py-4 text-center">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 className="size-8" /></span>
          <p className="mt-4 text-3xl font-extrabold text-navy-900">{formatINR(done.amount)}</p>
          <p className="text-sm text-slate-500">{done.label} · {done.mode}</p>
          <p className="mt-3 inline-block rounded-xl bg-slate-100 px-3 py-1.5 font-mono text-xs text-navy-900">{done.txn}</p>
          <div><Button className="mt-6" onClick={onClose}>Done</Button></div>
        </div>
      )}
    </Modal>
  )
}

export default function Fees() {
  const { instalments, payments, profile } = useApp()
  const [receipt, setReceipt] = useState(null)
  const [paying, setPaying] = useState(null)

  const total = instalments.reduce((s, i) => s + i.amount, 0)
  const paid = instalments.filter((i) => i.status === 'Paid').reduce((s, i) => s + i.amount, 0)
  const pending = total - paid
  const next = instalments.find((i) => i.status !== 'Paid')

  const columns = [
    { key: 'date', label: 'Date', render: (p) => <span className="whitespace-nowrap">{formatDate(p.date)}</span> },
    { key: 'label', label: 'Towards' },
    { key: 'txn', label: 'Transaction ID', render: (p) => <span className="font-mono text-xs">{p.txn}</span> },
    { key: 'mode', label: 'Mode' },
    { key: 'amount', label: 'Amount', align: 'right', render: (p) => <span className="font-semibold tabular-nums">{formatINR(p.amount)}</span> },
    { key: 'status', label: 'Status', render: (p) => <Badge tone={statusTone[p.status]} dot>{p.status}</Badge> },
    { key: 'receipt', label: 'Receipt', align: 'right', render: (p) => (p.status === 'Success' ? <Button size="sm" variant="outline" icon={Download} onClick={() => setReceipt(p)}>Receipt</Button> : <span className="text-xs text-slate-400">Not issued</span>) },
  ]

  return (
    <>
      <PageHeader title="My Fees" subtitle={`${profile.program} · ${profile.batch}`} actions={next && <Button variant="gold" icon={Wallet} onClick={() => setPaying(next)}>Pay {formatINR(next.amount)}</Button>} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={IndianRupee} label="Total course fee" value={formatINR(total)} tone="blue" />
        <DashboardCard icon={CheckCircle2} label="Paid amount" value={formatINR(paid)} hint={`${payments.filter((p) => p.status === 'Success').length} successful payments`} tone="green" />
        <DashboardCard icon={Wallet} label="Pending amount" value={formatINR(pending)} tone={pending ? 'rose' : 'green'} />
        <DashboardCard icon={CalendarClock} label="Next due date" value={next ? formatDate(next.due, { day: 'numeric', month: 'short' }) : '—'} hint={next ? `${daysUntil(next.due)} days left` : 'Fully paid'} tone="gold" />
      </div>

      <div className="mb-6 grid gap-6 xl:grid-cols-[1fr_1.6fr]">
        <SectionCard title="Payment status">
          <Donut data={[{ name: 'Paid', value: paid, color: '#059669' }, { name: 'Pending', value: pending, color: '#e2b956' }]} centerValue={`${Math.round((paid / total) * 100)}%`} centerLabel="paid" height={220} />
          <ProgressBar value={(paid / total) * 100} color="#059669" className="mt-4" />
          <div className="mt-3 flex justify-between text-sm"><span className="text-slate-500">Paid {formatINR(paid)}</span><span className="font-semibold text-navy-900">Balance {formatINR(pending)}</span></div>
        </SectionCard>

        <SectionCard title="Instalment schedule">
          <ol className="space-y-3">
            {instalments.map((i) => {
              const overdue = i.status !== 'Paid' && daysUntil(i.due) < 0
              return (
                <li key={i.id} className={cn('flex flex-wrap items-center gap-3 rounded-2xl border p-3.5', i.status === 'Paid' ? 'border-slate-100' : 'border-gold-300 bg-gold-50/50')}>
                  <span className={cn('flex size-10 items-center justify-center rounded-xl', i.status === 'Paid' ? 'bg-emerald-50 text-emerald-600' : 'bg-gold-100 text-gold-700')}>
                    {i.status === 'Paid' ? <CheckCircle2 className="size-5" /> : <CalendarClock className="size-5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-navy-900">{i.label}</p>
                    <p className="text-xs text-slate-500">Due {formatDate(i.due)}</p>
                  </div>
                  <p className="font-extrabold text-navy-900 tabular-nums">{formatINR(i.amount)}</p>
                  {i.status === 'Paid' ? <Badge tone="green">Paid</Badge> : <Button size="sm" variant="gold" onClick={() => setPaying(i)}>{overdue ? 'Pay overdue' : 'Pay now'}</Button>}
                </li>
              )
            })}
          </ol>
        </SectionCard>
      </div>

      <h2 className="mb-3 text-lg font-bold text-navy-900">Payment history</h2>
      <ResponsiveTable columns={columns} rows={payments} mobileTitle={(p) => <div className="flex items-center justify-between"><p className="font-bold text-navy-900">{p.label}</p><p className="font-extrabold">{formatINR(p.amount)}</p></div>} />

      <ReceiptModal payment={receipt} onClose={() => setReceipt(null)} />
      {paying && <PayModal instalment={paying} onClose={() => setPaying(null)} />}
    </>
  )
}
