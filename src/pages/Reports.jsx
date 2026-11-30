import { useState } from 'react'
import { CalendarRange, Download, FileBarChart, FileSpreadsheet, Loader2, TrendingUp } from 'lucide-react'
import { AreaTrend, BarCompare, Donut, LineTrend } from '../components/Charts'
import DashboardCard from '../components/DashboardCard'
import Modal from '../components/Modal'
import { Badge, Button, PageHeader, SectionCard, Select } from '../components/ui'
import { useApp } from '../context/AppContext'
import { attendanceTrend, enrollmentTrend, revenueByCourse, scoreTrend, subjectPerformance, subjectStyle } from '../data/mockData'
import { cn } from '../lib/utils'

const reports = [
  { id: 'r1', title: 'Monthly fee collection', desc: 'Receipts by mode, course and batch', icon: FileSpreadsheet },
  { id: 'r2', title: 'Attendance register', desc: 'Batch-wise daily attendance', icon: CalendarRange },
  { id: 'r3', title: 'Test performance', desc: 'Scores, ranks and accuracy by subject', icon: TrendingUp },
  { id: 'r4', title: 'Enrolment funnel', desc: 'Enquiries → counselling → admission', icon: FileBarChart },
]

export default function Reports() {
  const { toast } = useApp()
  const [range, setRange] = useState('6m')
  const [generating, setGenerating] = useState(null)
  const [format, setFormat] = useState('PDF')
  const [pick, setPick] = useState(null)

  const generate = () => {
    const r = pick
    setPick(null)
    setGenerating(r.id)
    setTimeout(() => {
      setGenerating(null)
      toast(`${r.title} (${format}) is ready in your downloads.`, 'success', 'Report generated')
    }, 1500)
  }

  return (
    <>
      <PageHeader
        title="Reports"
        subtitle="Academic and financial analytics across all batches."
        actions={<Select value={range} onChange={setRange} options={[{ value: '1m', label: 'Last 30 days' }, { value: '6m', label: 'Last 6 months' }, { value: 'fy', label: 'This financial year' }]} className="w-52" aria-label="Date range" />}
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard icon={TrendingUp} label="New enrolments" value={enrollmentTrend.reduce((s, m) => s + m.students, 0)} trend={14} tone="blue" />
        <DashboardCard icon={FileSpreadsheet} label="Fee collected" value={`₹${enrollmentTrend.reduce((s, m) => s + m.revenue, 0).toFixed(1)}L`} trend={18} tone="gold" />
        <DashboardCard icon={CalendarRange} label="Avg attendance" value={`${Math.round(attendanceTrend.reduce((s, w) => s + w.attendance, 0) / attendanceTrend.length)}%`} trend={2} tone="green" />
        <DashboardCard icon={FileBarChart} label="Avg mock score" value="69%" trend={5} tone="violet" />
      </div>

      <div className="mb-6 grid gap-6 xl:grid-cols-2">
        <SectionCard title="Enrolments & collections" action={<Badge tone="blue">Monthly</Badge>}>
          <AreaTrend data={enrollmentTrend} xKey="month" series={[{ key: 'students', name: 'Students', color: '#2f66f0' }]} height={250} />
        </SectionCard>
        <SectionCard title="Subject performance" action={<Badge>Average vs topper, %</Badge>}>
          <BarCompare data={subjectPerformance} xKey="subject" unit="%" series={[{ key: 'average', name: 'Batch average', color: '#2f66f0' }, { key: 'top', name: 'Topper', color: '#d4a537' }]} height={250} />
        </SectionCard>
        <SectionCard title="Weekly attendance" action={<Badge tone="green">Target 90%</Badge>}>
          <LineTrend data={attendanceTrend} xKey="week" unit="%" domain={[80, 100]} series={[{ key: 'attendance', name: 'Attendance', color: '#059669' }]} height={250} />
        </SectionCard>
        <SectionCard title="Warrior A — mock score trend" action={<Badge>Batch avg, %</Badge>}>
          <LineTrend data={scoreTrend} xKey="test" unit="%" series={['Physics', 'Chemistry', 'Mathematics'].map((s) => ({ key: s, color: subjectStyle[s].color }))} height={250} />
        </SectionCard>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_1.5fr]">
        <SectionCard title="Revenue share by programme">
          <Donut data={revenueByCourse} unit="L" height={220} centerValue="₹105L" centerLabel="FY to date" />
        </SectionCard>
        <SectionCard title="Export reports">
          <div className="grid gap-3 sm:grid-cols-2">
            {reports.map((r) => (
              <button key={r.id} onClick={() => setPick(r)} disabled={generating === r.id} className={cn('flex cursor-pointer items-start gap-3 rounded-2xl border border-slate-200 p-4 text-left transition hover:border-royal-200 hover:bg-royal-50/50 disabled:cursor-wait disabled:opacity-70')}>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-600">{generating === r.id ? <Loader2 className="size-5 animate-spin" /> : <r.icon className="size-5" />}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-navy-900">{r.title}</span>
                  <span className="block text-xs text-slate-500">{generating === r.id ? 'Generating…' : r.desc}</span>
                </span>
                <Download className="size-4 shrink-0 text-slate-400" />
              </button>
            ))}
          </div>
        </SectionCard>
      </div>

      <Modal open={!!pick} onClose={() => setPick(null)} title={pick?.title} subtitle={pick?.desc} icon={Download} size="sm" footer={<><Button variant="outline" onClick={() => setPick(null)}>Cancel</Button><Button icon={Download} onClick={generate}>Generate</Button></>}>
        <p className="mb-3 text-sm font-semibold text-navy-900">Format</p>
        <div className="grid grid-cols-3 gap-2">
          {['PDF', 'Excel', 'CSV'].map((f) => (
            <button key={f} onClick={() => setFormat(f)} className={cn('h-11 cursor-pointer rounded-xl border-2 text-sm font-semibold transition', format === f ? 'border-royal-500 bg-royal-50 text-royal-700' : 'border-slate-200 text-slate-600')}>{f}</button>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-500">Range: {range === '1m' ? 'last 30 days' : range === '6m' ? 'last 6 months' : 'this financial year'}</p>
      </Modal>
    </>
  )
}
