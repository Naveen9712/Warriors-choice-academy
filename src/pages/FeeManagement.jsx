import { useMemo, useState } from 'react'
import { AlertTriangle, BellRing, CheckCircle2, IndianRupee, Plus, Receipt, Wallet } from 'lucide-react'
import { AreaTrend } from '../components/Charts'
import DashboardCard from '../components/DashboardCard'
import Modal from '../components/Modal'
import { Avatar, Badge, Button, Field, PageHeader, ProgressBar, ResponsiveTable, SearchInput, SectionCard, Select, Tabs } from '../components/ui'
import { useApp } from '../context/AppContext'
import { enrollmentTrend, formatDate, formatINR } from '../data/mockData'
import { cn, daysUntil } from '../lib/utils'

const feeStatus = (f) => (f.paid >= f.total ? 'Paid' : f.due !== '—' && daysUntil(f.due) < 0 ? 'Overdue' : f.paid > 0 ? 'Partial' : 'Due')
const tone = { Paid: 'green', Partial: 'amber', Due: 'blue', Overdue: 'red' }

export default function FeeManagement() {
  const { feeLedger, setFeeLedger, recentPayments, setRecentPayments, setStudents, toast } = useApp()
  const [tab, setTab] = useState('All')
  const [q, setQ] = useState('')
  const [recording, setRecording] = useState(null)
  const [form, setForm] = useState({ amount: '', mode: 'UPI', ref: '' })
  const [error, setError] = useState('')

  const ledger = useMemo(() => feeLedger.map((f) => ({ ...f, status: feeStatus(f), balance: f.total - f.paid })), [feeLedger])
  const rows = ledger.filter((f) => (tab === 'All' || f.status === tab) && (f.name + f.studentId).toLowerCase().includes(q.toLowerCase()))
  const totals = ledger.reduce((a, f) => ({ total: a.total + f.total, paid: a.paid + f.paid }), { total: 0, paid: 0 })
  const overdue = ledger.filter((f) => f.status === 'Overdue')

  const openRecord = (f) => {
    setRecording(f)
    setForm({ amount: String(f.balance), mode: 'UPI', ref: '' })
    setError('')
  }

  const record = () => {
    const amt = Number(form.amount)
    if (!amt || amt <= 0) return setError('Enter the amount received.')
    if (amt > recording.balance) return setError(`Amount can’t exceed the balance of ${formatINR(recording.balance)}.`)
    const now = new Date()
    setFeeLedger((l) => l.map((f) => (f.studentId === recording.studentId ? { ...f, paid: f.paid + amt, due: f.paid + amt >= f.total ? '—' : f.due } : f)))
    setRecentPayments((p) => [{ id: `RP-${now.getTime()}`, name: recording.name, amount: amt, mode: form.mode, date: now.toISOString(), txn: form.ref || `CASH-${String(now.getTime()).slice(-6)}` }, ...p])
    if (recording.status === 'Overdue') setStudents((ss) => ss.map((s) => (s.id === recording.studentId && s.status === 'On Hold' ? { ...s, status: 'Active' } : s)))
    toast(`${formatINR(amt)} recorded for ${recording.name}. Receipt sent by SMS.`, 'success', 'Payment recorded')
    setRecording(null)
  }

  const columns = [
    { key: 'name', label: 'Student', hideOnMobile: true, render: (f) => <div className="flex items-center gap-3"><Avatar name={f.name} size={34} /><div><p className="font-semibold text-navy-900">{f.name}</p><p className="text-xs text-slate-500">{f.studentId}</p></div></div> },
    { key: 'course', label: 'Course', render: (f) => <span className="block max-w-[200px] truncate">{f.course.split(' — ')[0]}</span> },
    { key: 'total', label: 'Total', align: 'right', render: (f) => <span className="tabular-nums">{formatINR(f.total)}</span> },
    { key: 'paid', label: 'Paid', align: 'right', render: (f) => <div className="ml-auto w-28"><p className="tabular-nums">{formatINR(f.paid)}</p><ProgressBar value={(f.paid / f.total) * 100} height={4} color={f.status === 'Paid' ? '#059669' : '#2f66f0'} className="mt-1" /></div> },
    { key: 'balance', label: 'Balance', align: 'right', render: (f) => <span className={cn('font-semibold tabular-nums', f.balance ? 'text-navy-900' : 'text-slate-400')}>{formatINR(f.balance)}</span> },
    { key: 'due', label: 'Next due', render: (f) => <span className={cn('whitespace-nowrap', f.status === 'Overdue' && 'font-semibold text-rose-600')}>{f.due === '—' ? '—' : formatDate(f.due, { day: 'numeric', month: 'short' })}</span> },
    { key: 'status', label: 'Status', render: (f) => <Badge tone={tone[f.status]} dot>{f.status}</Badge> },
    {
      key: 'act', label: '', align: 'right', render: (f) => f.status !== 'Paid' ? (
        <div className="flex justify-end gap-1.5">
          <Button size="sm" variant="ghost" icon={BellRing} onClick={() => toast(`Fee reminder sent to ${f.name} and parent.`, 'success')} aria-label={`Remind ${f.name}`} />
          <Button size="sm" icon={Plus} onClick={() => openRecord(f)}>Record</Button>
        </div>
      ) : <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600"><CheckCircle2 className="size-4" />Cleared</span>,
    },
  ]

  return (
    <>
      <PageHeader title="Fee Management" subtitle="Track dues, record offline payments and send reminders."
        actions={<Button variant="outline" icon={BellRing} disabled={!overdue.length} onClick={() => toast(`Reminders sent to ${overdue.length} overdue accounts.`, 'success', 'Bulk reminder')}>Remind overdue ({overdue.length})</Button>} />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={IndianRupee} label="Billed (listed)" value={formatINR(totals.total)} tone="blue" />
        <DashboardCard icon={CheckCircle2} label="Collected" value={formatINR(totals.paid)} hint={`${Math.round((totals.paid / totals.total) * 100)}% collection rate`} tone="green" />
        <DashboardCard icon={Wallet} label="Outstanding" value={formatINR(totals.total - totals.paid)} tone="gold" />
        <DashboardCard icon={AlertTriangle} label="Overdue accounts" value={overdue.length} hint={formatINR(overdue.reduce((s, f) => s + f.balance, 0))} tone="rose" />
      </div>

      <div className="mb-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <SectionCard title="Monthly collections" action={<Badge tone="blue">₹ lakh</Badge>}>
          <AreaTrend data={enrollmentTrend} xKey="month" prefix="₹" unit="L" series={[{ key: 'revenue', name: 'Collected', color: '#d4a537' }]} height={240} />
        </SectionCard>
        <SectionCard title="Latest receipts" bodyClass="px-3 pb-3 pt-2">
          <ul>
            {recentPayments.slice(0, 5).map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-xl p-2.5">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><Receipt className="size-4" /></span>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold text-navy-900">{p.name}</p><p className="truncate font-mono text-[11px] text-slate-500">{p.txn}</p></div>
                <div className="text-right"><p className="text-sm font-bold text-emerald-700">{formatINR(p.amount)}</p><p className="text-[11px] text-slate-400">{p.mode}</p></div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs value={tab} onChange={setTab} tabs={['All', 'Overdue', 'Due', 'Partial', 'Paid'].map((t) => ({ value: t, label: t, count: t === 'All' ? ledger.length : ledger.filter((f) => f.status === t).length }))} />
        <SearchInput value={q} onChange={setQ} placeholder="Search student or ID…" className="lg:w-72" />
      </div>
      <ResponsiveTable columns={columns} rows={rows} rowKey="studentId" mobileTitle={(f) => <div className="flex items-center gap-3"><Avatar name={f.name} size={36} /><div><p className="font-bold text-navy-900">{f.name}</p><p className="text-xs text-slate-500">{f.studentId}</p></div></div>} />

      <Modal open={!!recording} onClose={() => setRecording(null)} title="Record payment" subtitle={recording && `${recording.name} · balance ${formatINR(recording.balance)}`} icon={Wallet} size="sm"
        footer={<><Button variant="outline" onClick={() => setRecording(null)}>Cancel</Button><Button onClick={record}>Save payment</Button></>}>
        <div className="space-y-4">
          <Field label="Amount received (₹)" error={error}>
            <input className={cn('input text-lg font-bold', error && 'input-error')} inputMode="numeric" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value.replace(/\D/g, '') })} />
          </Field>
          <Field label="Payment mode"><Select value={form.mode} onChange={(v) => setForm({ ...form, mode: v })} options={['UPI', 'Cash', 'Cheque', 'Net Banking', 'Debit Card']} /></Field>
          <Field label="Reference / cheque no." hint="Optional"><input className="input" value={form.ref} onChange={(e) => setForm({ ...form, ref: e.target.value })} /></Field>
        </div>
      </Modal>
    </>
  )
}
