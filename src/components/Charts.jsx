import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart,
  PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

export const CHART_COLORS = ['#2f66f0', '#d4a537', '#0f9f8f', '#7c5cff', '#e0577a', '#94a3b8']

const axis = { stroke: '#94a3b8', fontSize: 12, tickLine: false, axisLine: false }

function ChartTooltip({ active, payload, label, unit = '', prefix = '' }) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm shadow-lift">
      {label !== undefined && <p className="mb-1 font-semibold text-navy-900">{label}</p>}
      {payload.map((p) => (
        <p key={p.dataKey || p.name} className="flex items-center gap-2 text-slate-600">
          <span className="size-2 rounded-full" style={{ background: p.color || p.payload?.fill }} />
          {p.name}: <span className="font-semibold text-navy-900 tabular-nums">{prefix}{p.value}{unit}</span>
        </p>
      ))}
    </div>
  )
}

export function AreaTrend({ data, xKey, series, height = 260, unit, prefix }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <defs>
          {series.map((s, i) => (
            <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color || CHART_COLORS[i]} stopOpacity={0.28} />
              <stop offset="100%" stopColor={s.color || CHART_COLORS[i]} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid vertical={false} stroke="#eef2f7" />
        <XAxis dataKey={xKey} {...axis} />
        <YAxis {...axis} width={48} />
        <Tooltip content={<ChartTooltip unit={unit} prefix={prefix} />} cursor={{ stroke: '#cbd5e1', strokeDasharray: 4 }} />
        {series.map((s, i) => (
          <Area key={s.key} type="monotone" dataKey={s.key} name={s.name || s.key} stroke={s.color || CHART_COLORS[i]} strokeWidth={2.5} fill={`url(#grad-${s.key})`} activeDot={{ r: 5, strokeWidth: 2, stroke: '#fff' }} />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  )
}

export function BarCompare({ data, xKey, series, height = 260, unit, stacked, radius = 6 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }} barGap={4}>
        <CartesianGrid vertical={false} stroke="#eef2f7" />
        <XAxis dataKey={xKey} {...axis} />
        <YAxis {...axis} width={48} />
        <Tooltip content={<ChartTooltip unit={unit} />} cursor={{ fill: 'rgba(47,102,240,0.06)' }} />
        {series.length > 1 && <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />}
        {series.map((s, i) => (
          <Bar key={s.key} dataKey={s.key} name={s.name || s.key} fill={s.color || CHART_COLORS[i]} radius={[radius, radius, 0, 0]} maxBarSize={36} stackId={stacked ? 'a' : undefined} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  )
}

export function LineTrend({ data, xKey, series, height = 260, unit, domain }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#eef2f7" />
        <XAxis dataKey={xKey} {...axis} />
        <YAxis {...axis} width={48} domain={domain} />
        <Tooltip content={<ChartTooltip unit={unit} />} />
        {series.length > 1 && <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 12, paddingTop: 8 }} />}
        {series.map((s, i) => (
          <Line key={s.key} type="monotone" dataKey={s.key} name={s.name || s.key} stroke={s.color || CHART_COLORS[i]} strokeWidth={2.5} dot={{ r: 3, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 5 }} />
        ))}
      </LineChart>
    </ResponsiveContainer>
  )
}

export function Donut({ data, height = 240, unit = '', centerLabel, centerValue }) {
  return (
    <div className="relative" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip content={<ChartTooltip unit={unit} />} />
          <Pie data={data} dataKey="value" nameKey="name" innerRadius="62%" outerRadius="88%" paddingAngle={2} stroke="none">
            {data.map((d, i) => (
              <Cell key={d.name} fill={d.color || CHART_COLORS[i % CHART_COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      {centerValue && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-extrabold text-navy-900">{centerValue}</span>
          <span className="text-xs font-medium text-slate-500">{centerLabel}</span>
        </div>
      )}
    </div>
  )
}

export function RadialProgress({ value, size = 150, color = '#2f66f0', label }) {
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart innerRadius="78%" outerRadius="100%" data={[{ value }]} startAngle={90} endAngle={-270}>
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar dataKey="value" cornerRadius={20} fill={color} background={{ fill: '#eef2f7' }} />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-extrabold text-navy-900 tabular-nums">{value}%</span>
        {label && <span className="text-xs font-medium text-slate-500">{label}</span>}
      </div>
    </div>
  )
}
