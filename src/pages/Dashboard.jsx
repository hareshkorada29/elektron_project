import {
  ArrowLeft,
  BadgeIndianRupee,
  BellRing,
  ChartColumnBig,
  Cpu,
  FileText,
  Home,
  Lightbulb,
  Mail,
  MapPin,
  Radio,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  ToggleLeft,
  UserCircle2,
  Wifi,
  Zap,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { createInitialSimulation, simulateNextState, toggleDeviceState } from '../utils/simulateEnergy'

const sectionTiles = [
  {
    id: 'today',
    title: "Today's Usage",
    subtitle: 'Live today',
    icon: Zap,
    span: 'col-span-2',
    accent: 'from-cyan-400/20 to-emerald-400/10',
    glow: 'shadow-[0_0_34px_rgba(34,211,238,0.12)]',
  },
  {
    id: 'daily',
    title: 'Daily Usage',
    subtitle: 'Week flow',
    icon: Zap,
    span: 'col-span-1',
    accent: 'from-cyan-400/18 to-sky-500/8',
    glow: 'shadow-[0_0_30px_rgba(34,211,238,0.08)]',
  },
  {
    id: 'report',
    title: 'Monthly Report',
    subtitle: 'Month list',
    icon: FileText,
    span: 'col-span-1',
    accent: 'from-emerald-400/18 to-lime-400/8',
    glow: 'shadow-[0_0_30px_rgba(74,222,128,0.08)]',
  },
  {
    id: 'graph',
    title: 'Devices Usage Graph',
    subtitle: 'Graph and list',
    icon: ChartColumnBig,
    span: 'col-span-2',
    accent: 'from-fuchsia-400/16 to-violet-500/8',
    glow: 'shadow-[0_0_34px_rgba(217,70,239,0.10)]',
  },
  {
    id: 'sensors',
    title: 'Sensor Connections',
    subtitle: 'IoT status',
    icon: Radio,
    span: 'col-span-1',
    accent: 'from-rose-400/16 to-orange-400/8',
    glow: 'shadow-[0_0_28px_rgba(251,113,133,0.08)]',
  },
  {
    id: 'devices',
    title: 'Devices Connected',
    subtitle: 'Device grid',
    icon: ToggleLeft,
    span: 'col-span-1',
    accent: 'from-indigo-400/16 to-cyan-400/8',
    glow: 'shadow-[0_0_30px_rgba(99,102,241,0.08)]',
  },
  {
    id: 'bill',
    title: 'Monthly Bill',
    subtitle: 'Estimate flow',
    icon: BadgeIndianRupee,
    span: 'col-span-1',
    accent: 'from-amber-400/18 to-yellow-400/8',
    glow: 'shadow-[0_0_28px_rgba(251,191,36,0.08)]',
  },
  {
    id: 'suggestions',
    title: 'Suggestions',
    subtitle: 'Reduce power',
    icon: Lightbulb,
    span: 'col-span-1',
    accent: 'from-teal-400/16 to-emerald-400/8',
    glow: 'shadow-[0_0_30px_rgba(45,212,191,0.08)]',
  },
  {
    id: 'alerts',
    title: 'Smart Alerts',
    subtitle: 'Watch anomalies',
    icon: BellRing,
    span: 'col-span-1',
    accent: 'from-rose-400/18 to-pink-500/8',
    glow: 'shadow-[0_0_30px_rgba(244,63,94,0.08)]',
  },
]

const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August']
const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const usageColor = (value) => {
  if (value < 30) return '#84cc16'
  if (value < 50) return '#facc15'
  return '#ef4444'
}

function SegmentedTabs({ value, onChange }) {
  return (
    <div className="mb-5 grid grid-cols-2 overflow-hidden rounded-2xl border border-cyan-400/10 bg-[#0a1427]/90 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <button
        type="button"
        onClick={() => onChange('graphical')}
        className={`rounded-xl py-3 text-sm font-semibold tracking-[0.18em] uppercase transition duration-200 hover:scale-[1.02] ${
          value === 'graphical'
            ? 'border border-cyan-300/30 bg-gradient-to-r from-cyan-400/20 to-sky-400/10 text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.14)]'
            : 'text-slate-500 hover:bg-cyan-400/8 hover:text-cyan-200'
        }`}
      >
        Graphical
      </button>
      <button
        type="button"
        onClick={() => onChange('numerical')}
        className={`rounded-xl py-3 text-sm font-semibold tracking-[0.18em] uppercase transition duration-200 hover:scale-[1.02] ${
          value === 'numerical'
            ? 'border border-fuchsia-300/30 bg-gradient-to-r from-fuchsia-400/20 to-violet-400/10 text-fuchsia-100 shadow-[0_0_24px_rgba(217,70,239,0.14)]'
            : 'text-slate-500 hover:bg-fuchsia-400/8 hover:text-fuchsia-200'
        }`}
      >
        Numerical
      </button>
    </div>
  )
}

function DetailShell({ title, subtitle, onBack, children, tabs, tabValue, onTabChange }) {
  return (
    <div className="flex h-full min-h-0 flex-col rounded-[2rem] border border-cyan-400/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.94),rgba(5,10,24,0.98))] p-4 shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl">
      {tabs ? <SegmentedTabs value={tabValue} onChange={onTabChange} /> : null}
      <div className="mb-5 flex items-center gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-200 hover:-translate-y-0.5 hover:border-cyan-300/30 hover:bg-cyan-400/10 hover:text-cyan-100 hover:shadow-[0_0_22px_rgba(34,211,238,0.14)]"
        >
          <ArrowLeft size={20} />
        </button>
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-slate-400">{subtitle}</p>
          <h2 className="font-['Space_Grotesk'] text-2xl font-semibold text-white">{title}</h2>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto pr-1">{children}</div>
    </div>
  )
}

function DataRow({ title, value, tone = 'slate' }) {
  const tones = {
    slate:
      'border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] text-white',
    cyan: 'border-cyan-400/20 bg-[linear-gradient(180deg,rgba(34,211,238,0.16),rgba(34,211,238,0.06))] text-cyan-50',
    pink: 'border-fuchsia-400/20 bg-[linear-gradient(180deg,rgba(217,70,239,0.16),rgba(217,70,239,0.06))] text-fuchsia-50',
    amber: 'border-amber-400/20 bg-[linear-gradient(180deg,rgba(251,191,36,0.16),rgba(251,191,36,0.06))] text-amber-50',
  }

  return (
    <div
      className={`group rounded-2xl border px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-0.5 hover:scale-[1.01] hover:border-cyan-300/30 hover:shadow-[0_0_28px_rgba(34,211,238,0.12),inset_0_1px_0_rgba(255,255,255,0.06)] ${tones[tone]}`}
    >
      <p className="text-sm uppercase tracking-[0.14em] text-slate-300 transition group-hover:text-cyan-200">
        {title}
      </p>
      <p className="mt-2 text-xl font-semibold transition group-hover:text-white">{value}</p>
    </div>
  )
}

function DigitalTooltip({ active, payload, label, labelKey = 'Label' }) {
  if (!active || !payload?.length) {
    return null
  }

  const point = payload[0]

  return (
    <div className="min-w-[140px] rounded-2xl border border-cyan-300/20 bg-slate-950/95 px-3 py-2 shadow-[0_0_24px_rgba(34,211,238,0.16)] backdrop-blur-xl">
      <p className="text-[10px] uppercase tracking-[0.18em] text-cyan-200/70">{labelKey}</p>
      <p className="mt-1 text-sm font-semibold text-white">{label}</p>
      <p className="mt-2 font-['Space_Grotesk'] text-2xl font-bold text-cyan-100">
        {point.value}
        <span className="ml-1 text-sm font-medium text-cyan-200/80">units</span>
      </p>
    </div>
  )
}

function Dashboard() {
  const [simulation, setSimulation] = useState(createInitialSimulation)
  const [activeSection, setActiveSection] = useState(null)
  const [selectedMonth, setSelectedMonth] = useState(null)
  const [selectedMonthDay, setSelectedMonthDay] = useState(null)
  const [selectedDailyDay, setSelectedDailyDay] = useState(null)
  const [modes, setModes] = useState({
    daily: 'graphical',
    dailyDetail: 'graphical',
    monthDetail: 'graphical',
    graph: 'graphical',
    bill: 'graphical',
  })

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSimulation((current) => simulateNextState(current))
    }, 3000)

    return () => window.clearInterval(intervalId)
  }, [])

  const appliances = Object.values(simulation.appliances)

  const weeklyUsage = weekDays.map((day, index) => {
    const units = 18 + ((index + 3) * 9 + Math.round(simulation.totalLoad * 5)) % 56
    return { day, units, fill: usageColor(units) }
  })

  const monthlyDailyUsage = Array.from({ length: 30 }, (_, index) => {
    const units = 20 + ((index + 4) * 11 + Math.round(simulation.dailyUsage * 3)) % 88
    return {
      day: index + 1,
      units,
    }
  })

  const monthlyData = months.map((month, index) => {
    const units = Math.round(simulation.dailyUsage * (11 + index) + index * 7)
    return { month, units, bill: units * 6 }
  })

  const currentMonthName = months[Math.min(new Date().getMonth(), months.length - 1)]
  const currentMonthUnits = monthlyData.find((entry) => entry.month === currentMonthName)?.units ?? monthlyData[0].units
  const monthlyMilestones = [100, 150, 200].filter((milestone) => currentMonthUnits >= milestone)
  const notifications = [
    ...monthlyMilestones.map((milestone, index) => ({
      id: `milestone-${milestone}`,
      tone: index === monthlyMilestones.length - 1 ? 'amber' : 'cyan',
      title: `${milestone} units reached this month`,
      detail: `Your home has consumed ${milestone} units in ${currentMonthName}. Current tracked usage is ${currentMonthUnits} units.`,
      meta: `${currentMonthName} milestone`,
    })),
    ...simulation.alerts.slice(0, 3).map((alert) => ({
      id: alert.id,
      tone: 'pink',
      title: alert.title,
      detail: alert.detail,
      meta: 'Live energy alert',
    })),
  ]

  const todayTimeline = [
    { time: '06:00', units: Math.max(8, Math.round(simulation.totalLoad * 3)) },
    { time: '09:00', units: Math.max(12, Math.round(simulation.totalLoad * 5)) },
    { time: '12:00', units: Math.max(18, Math.round(simulation.totalLoad * 7)) },
    { time: '15:00', units: Math.max(16, Math.round(simulation.totalLoad * 6.5)) },
    { time: '18:00', units: Math.max(22, Math.round(simulation.totalLoad * 8)) },
    { time: '21:00', units: Math.max(14, Math.round(simulation.totalLoad * 5.5)) },
  ]

  const monthlyDayBreakdown = months.reduce((accumulator, month, monthIndex) => {
    accumulator[month] = Array.from({ length: 30 }, (_, dayIndex) => ({
      day: dayIndex + 1,
      units: 18 + ((monthIndex + 2) * 9 + (dayIndex + 3) * 7 + Math.round(simulation.totalLoad * 6)) % 92,
    }))
    return accumulator
  }, {})

  const dailyDeviceBreakdown = Array.from({ length: 30 }, (_, dayIndex) => {
    const day = dayIndex + 1
    const devices = appliances.map((appliance, applianceIndex) => ({
      name: appliance.name,
      units: 6 + ((day + 2) * (applianceIndex + 3) * 5 + Math.round(simulation.totalLoad * 8)) % 28,
      color: appliance.accent,
    }))

    return { day, devices }
  })

  const monthDayDeviceBreakdown = months.reduce((accumulator, month, monthIndex) => {
    accumulator[month] = Array.from({ length: 30 }, (_, dayIndex) => {
      const day = dayIndex + 1
      const devices = appliances.map((appliance, applianceIndex) => ({
        name: appliance.name,
        units:
          5 +
          ((monthIndex + 2) * 7 + (day + 1) * (applianceIndex + 4) * 3 + Math.round(simulation.totalLoad * 7)) %
            30,
        color: appliance.accent,
      }))

      return { day, devices }
    })

    return accumulator
  }, {})

  const deviceGraph = appliances.map((appliance) => ({
    name: appliance.name.replace('Washing Machine', 'Washer'),
    units: Math.round(appliance.currentLoad * 16 + appliance.cumulativeUsage * 15),
  }))

  const sensorData = appliances.map((appliance, index) => ({
    name: `${appliance.name} Sensor`,
    status: appliance.isOn ? 'Online' : 'Standby',
    node: `Node ${index + 1}`,
  }))

  const handleToggle = (deviceId) => {
    setSimulation((current) => {
      const nextAppliances = toggleDeviceState(current.appliances, deviceId)
      return {
        ...current,
        appliances: nextAppliances,
        activeDevices: Object.values(nextAppliances).filter((appliance) => appliance.isOn).length,
      }
    })
  }

  const renderSection = () => {
    if (activeSection === 'today') {
      return (
        <DetailShell title="Today's Usage" subtitle="Live Consumption" onBack={() => setActiveSection(null)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <DataRow title="Consumed today" value={`${simulation.dailyUsage.toFixed(2)} kWh`} tone="cyan" />
              <DataRow title="Current load" value={`${simulation.totalLoad.toFixed(2)} kW`} tone="pink" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <DataRow title="Active devices" value={`${simulation.activeDevices}`} />
              <DataRow title="Efficiency" value={`${simulation.efficiencyScore}%`} tone="amber" />
            </div>
            <div className="relative h-72 overflow-hidden rounded-2xl border border-cyan-400/10 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.10),transparent_30%),linear-gradient(180deg,rgba(6,15,34,0.98),rgba(8,18,42,0.98))] p-3 shadow-[0_0_28px_rgba(34,211,238,0.08),inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="mb-2 px-2">
                <p className="text-[10px] uppercase tracking-[0.18em] text-cyan-200/70">Today timeline</p>
                <p className="mt-1 text-sm font-semibold text-white">Usage pattern across the day</p>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={todayTimeline} margin={{ top: 16, right: 8, left: -22, bottom: 12 }}>
                  <defs>
                    <linearGradient id="todayLine" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="100%" stopColor="#4ade80" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(56,189,248,0.10)" vertical={false} strokeDasharray="4 6" />
                  <XAxis dataKey="time" tickLine={false} axisLine={false} tick={{ fill: '#dbeafe', fontSize: 12 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: '#7dd3fc', fontSize: 12 }} />
                  <Tooltip
                    cursor={{ stroke: 'rgba(34,211,238,0.18)' }}
                    content={<DigitalTooltip labelKey="Time" />}
                  />
                  <Line
                    type="monotone"
                    dataKey="units"
                    stroke="url(#todayLine)"
                    strokeWidth={3.5}
                    dot={{ r: 4, fill: '#0f172a', stroke: '#67e8f9', strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: '#ffffff', stroke: '#22d3ee', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </DetailShell>
      )
    }

    if (activeSection === 'daily') {
      if (selectedDailyDay) {
        const selectedDayData = dailyDeviceBreakdown.find((entry) => entry.day === selectedDailyDay)

        return (
          <DetailShell
            title={`Day ${selectedDailyDay} Usage`}
            subtitle="Device Breakdown"
            onBack={() => setSelectedDailyDay(null)}
            tabs
            tabValue={modes.dailyDetail}
            onTabChange={(value) => setModes((current) => ({ ...current, dailyDetail: value }))}
          >
            {modes.dailyDetail === 'graphical' ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <DataRow
                    title="Total usage"
                    value={`${selectedDayData.devices.reduce((sum, item) => sum + item.units, 0)} units`}
                    tone="cyan"
                  />
                  <DataRow title="Devices tracked" value={`${selectedDayData.devices.length}`} tone="pink" />
                </div>
                <div className="relative h-80 overflow-hidden rounded-2xl border border-cyan-400/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.10),transparent_30%),linear-gradient(180deg,rgba(6,15,34,0.98),rgba(8,18,42,0.98))] p-3 shadow-[0_0_30px_rgba(34,211,238,0.08),inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <div className="mb-2 px-2">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-cyan-200/70">Day telemetry</p>
                    <p className="mt-1 text-sm font-semibold text-white">Which device consumed how much</p>
                  </div>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={selectedDayData.devices} margin={{ top: 16, right: 8, left: -18, bottom: 12 }}>
                      <defs>
                        {selectedDayData.devices.map((device, index) => (
                          <linearGradient
                            key={device.name}
                            id={`deviceGradient-${selectedDailyDay}-${index}`}
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop offset="0%" stopColor={device.color} stopOpacity="1" />
                            <stop offset="100%" stopColor={device.color} stopOpacity="0.55" />
                          </linearGradient>
                        ))}
                      </defs>
                      <CartesianGrid vertical={false} stroke="rgba(56,189,248,0.10)" strokeDasharray="4 6" />
                      <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#dbeafe', fontSize: 11 }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fill: '#7dd3fc', fontSize: 12 }} />
                      <Tooltip
                        cursor={{ fill: 'rgba(34,211,238,0.06)' }}
                        content={<DigitalTooltip labelKey="Device" />}
                      />
                      <Bar dataKey="units" radius={[10, 10, 2, 2]} maxBarSize={34}>
                        {selectedDayData.devices.map((device, index) => (
                          <Cell
                            key={device.name}
                            fill={`url(#deviceGradient-${selectedDailyDay}-${index})`}
                          />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {selectedDayData.devices.map((device) => (
                  <DataRow key={device.name} title={device.name} value={`${device.units} units`} tone="cyan" />
                ))}
              </div>
            )}
          </DetailShell>
        )
      }

      return (
        <DetailShell
          title="Daily Usage"
          subtitle="Week Overview"
          onBack={() => {
            setSelectedDailyDay(null)
            setActiveSection(null)
          }}
          tabs
          tabValue={modes.daily}
          onTabChange={(value) => setModes((current) => ({ ...current, daily: value }))}
        >
          {modes.daily === 'graphical' ? (
            <>
              <div className="mb-4 flex items-start justify-between rounded-2xl border border-cyan-400/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div>
                  <p className="text-sm text-slate-400">Week analysis</p>
                  <p className="mt-2 text-lg font-semibold text-white">Live household pattern</p>
                  <div className="mt-4 flex gap-2">
                    <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/10 px-3 py-2">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-cyan-200/70">Peak</p>
                      <p className="mt-1 font-['Space_Grotesk'] text-lg font-bold text-cyan-100">
                        {Math.max(...weeklyUsage.map((item) => item.units))}u
                      </p>
                    </div>
                    <div className="rounded-xl border border-fuchsia-400/15 bg-fuchsia-400/10 px-3 py-2">
                      <p className="text-[10px] uppercase tracking-[0.16em] text-fuchsia-200/70">Average</p>
                      <p className="mt-1 font-['Space_Grotesk'] text-lg font-bold text-fuchsia-100">
                        {Math.round(
                          weeklyUsage.reduce((sum, item) => sum + item.units, 0) / weeklyUsage.length,
                        )}
                        u
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#84cc16]" />
                    <span>Low</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#facc15]" />
                    <span>Average</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-[#ef4444]" />
                    <span>High</span>
                  </div>
                </div>
              </div>
              <div className="relative h-80 overflow-hidden rounded-2xl border border-cyan-400/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.10),transparent_30%),linear-gradient(180deg,rgba(6,15,34,0.98),rgba(8,18,42,0.98))] p-3 shadow-[0_0_30px_rgba(34,211,238,0.08),inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="absolute inset-x-4 top-3 h-px bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent" />
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={weeklyUsage.map((entry, index) => ({
                      ...entry,
                      dayNumber: index + 1,
                    }))}
                    margin={{ top: 8, right: 6, left: -24, bottom: 0 }}
                    onClick={(state) => {
                      const dayNumber = state?.activePayload?.[0]?.payload?.dayNumber
                      if (dayNumber) {
                        setSelectedDailyDay(dayNumber)
                        setModes((current) => ({ ...current, dailyDetail: 'graphical' }))
                      }
                    }}
                  >
                    <defs>
                      <linearGradient id="digitalRed" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fb7185" />
                        <stop offset="100%" stopColor="#ef4444" />
                      </linearGradient>
                      <linearGradient id="digitalYellow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fde047" />
                        <stop offset="100%" stopColor="#facc15" />
                      </linearGradient>
                      <linearGradient id="digitalGreen" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#a3e635" />
                        <stop offset="100%" stopColor="#84cc16" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} stroke="rgba(56,189,248,0.10)" strokeDasharray="4 6" />
                    <ReferenceLine y={50} stroke="rgba(34,211,238,0.24)" strokeDasharray="3 5" />
                    <XAxis
                      dataKey="day"
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: '#dbeafe', fontSize: 13 }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tick={{ fill: '#7dd3fc', fontSize: 12 }}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(34,211,238,0.06)' }}
                      content={<DigitalTooltip labelKey="Day" />}
                    />
                    <Bar dataKey="units" radius={[10, 10, 2, 2]} maxBarSize={28}>
                      {weeklyUsage.map((entry) => (
                        <Cell
                          key={entry.day}
                          fill={
                            entry.fill === '#ef4444'
                              ? 'url(#digitalRed)'
                              : entry.fill === '#facc15'
                                ? 'url(#digitalYellow)'
                                : 'url(#digitalGreen)'
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          ) : (
            <div className="space-y-3">
              {monthlyDailyUsage.map((entry) => (
                <button
                  key={entry.day}
                  type="button"
                  onClick={() => {
                    setSelectedDailyDay(entry.day)
                    setModes((current) => ({ ...current, dailyDetail: 'numerical' }))
                  }}
                  className="block w-full text-left"
                >
                  <DataRow title={`Day ${entry.day}`} value={`${entry.units} units`} />
                </button>
              ))}
            </div>
          )}
        </DetailShell>
      )
    }

    if (activeSection === 'report') {
      if (selectedMonth) {
        if (selectedMonthDay) {
          const selectedMonthDayData = monthDayDeviceBreakdown[selectedMonth].find(
            (entry) => entry.day === selectedMonthDay,
          )

          return (
            <DetailShell
              title={`${selectedMonth} • Day ${selectedMonthDay}`}
              subtitle="Device Breakdown"
              onBack={() => setSelectedMonthDay(null)}
              tabs
              tabValue={modes.monthDetail}
              onTabChange={(value) => setModes((current) => ({ ...current, monthDetail: value }))}
            >
              {modes.monthDetail === 'graphical' ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <DataRow
                      title="Total usage"
                      value={`${selectedMonthDayData.devices.reduce((sum, item) => sum + item.units, 0)} units`}
                      tone="cyan"
                    />
                    <DataRow
                      title="Devices tracked"
                      value={`${selectedMonthDayData.devices.length}`}
                      tone="pink"
                    />
                  </div>
                  <div className="relative h-80 overflow-hidden rounded-2xl border border-cyan-400/10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.10),transparent_30%),linear-gradient(180deg,rgba(6,15,34,0.98),rgba(8,18,42,0.98))] p-3 shadow-[0_0_30px_rgba(34,211,238,0.08),inset_0_1px_0_rgba(255,255,255,0.04)]">
                    <div className="mb-2 px-2">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-cyan-200/70">
                        Device telemetry
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        Which device consumed how much
                      </p>
                    </div>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={selectedMonthDayData.devices}
                        margin={{ top: 16, right: 8, left: -18, bottom: 12 }}
                      >
                        <defs>
                          {selectedMonthDayData.devices.map((device, index) => (
                            <linearGradient
                              key={device.name}
                              id={`monthDeviceGradient-${selectedMonth}-${selectedMonthDay}-${index}`}
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="1"
                            >
                              <stop offset="0%" stopColor={device.color} stopOpacity="1" />
                              <stop offset="100%" stopColor={device.color} stopOpacity="0.55" />
                            </linearGradient>
                          ))}
                        </defs>
                        <CartesianGrid vertical={false} stroke="rgba(56,189,248,0.10)" strokeDasharray="4 6" />
                        <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fill: '#dbeafe', fontSize: 11 }} />
                        <YAxis tickLine={false} axisLine={false} tick={{ fill: '#7dd3fc', fontSize: 12 }} />
                        <Tooltip cursor={{ fill: 'rgba(34,211,238,0.06)' }} content={<DigitalTooltip labelKey="Device" />} />
                        <Bar dataKey="units" radius={[10, 10, 2, 2]} maxBarSize={34}>
                          {selectedMonthDayData.devices.map((device, index) => (
                            <Cell
                              key={device.name}
                              fill={`url(#monthDeviceGradient-${selectedMonth}-${selectedMonthDay}-${index})`}
                            />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {selectedMonthDayData.devices.map((device) => (
                    <DataRow key={device.name} title={device.name} value={`${device.units} units`} tone="cyan" />
                  ))}
                </div>
              )}
            </DetailShell>
          )
        }

        return (
          <DetailShell
            title={selectedMonth}
            subtitle="Daily Breakdown"
            onBack={() => {
              setSelectedMonthDay(null)
              setSelectedMonth(null)
            }}
          >
            <div className="space-y-3">
              {monthlyDayBreakdown[selectedMonth].map((entry) => (
                <button
                  key={entry.day}
                  type="button"
                  onClick={() => {
                    setSelectedMonthDay(entry.day)
                    setModes((current) => ({ ...current, monthDetail: 'numerical' }))
                  }}
                  className="block w-full text-left"
                >
                  <DataRow title={`Day ${entry.day}`} value={`${entry.units} units`} />
                </button>
              ))}
            </div>
          </DetailShell>
        )
      }

      return (
        <DetailShell
          title="Monthly Report"
          subtitle="Units by Month"
          onBack={() => {
            setSelectedMonth(null)
            setActiveSection(null)
          }}
        >
          <div className="space-y-3">
            {monthlyData.map((entry) => (
              <button
                key={entry.month}
                type="button"
                onClick={() => setSelectedMonth(entry.month)}
                className="block w-full text-left"
              >
                <DataRow title={entry.month} value={`${entry.units} units`} />
              </button>
            ))}
          </div>
        </DetailShell>
      )
    }

    if (activeSection === 'graph') {
      return (
        <DetailShell
          title="Devices Usage Graph"
          subtitle="Appliance Load"
          onBack={() => setActiveSection(null)}
          tabs
          tabValue={modes.graph}
          onTabChange={(value) => setModes((current) => ({ ...current, graph: value }))}
        >
          {modes.graph === 'graphical' ? (
            <div className="relative h-80 overflow-hidden rounded-2xl border border-cyan-400/10 bg-[radial-gradient(circle_at_top_right,rgba(217,70,239,0.08),transparent_28%),radial-gradient(circle_at_top_left,rgba(34,211,238,0.10),transparent_30%),linear-gradient(180deg,rgba(6,15,34,0.98),rgba(8,18,42,0.98))] p-3 shadow-[0_0_28px_rgba(56,189,248,0.08),inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="mb-2 flex items-center justify-between px-2">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-cyan-200/70">Device telemetry</p>
                  <p className="mt-1 text-sm font-semibold text-white">Realtime appliance signature</p>
                </div>
                <div className="rounded-full border border-cyan-400/15 bg-cyan-400/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-cyan-200">
                  Live
                </div>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={deviceGraph} margin={{ top: 16, right: 8, left: -22, bottom: 12 }}>
                  <defs>
                    <linearGradient id="lineGlow" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#22d3ee" />
                      <stop offset="50%" stopColor="#38bdf8" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="rgba(56,189,248,0.10)" vertical={false} strokeDasharray="4 6" />
                  <XAxis
                    dataKey="name"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: '#dbeafe', fontSize: 11 }}
                  />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill: '#7dd3fc', fontSize: 12 }} />
                  <Tooltip
                    cursor={{ stroke: 'rgba(34,211,238,0.18)' }}
                    content={<DigitalTooltip labelKey="Device" />}
                  />
                  <ReferenceLine y={30} stroke="rgba(168,85,247,0.18)" strokeDasharray="4 4" />
                  <Line
                    type="monotone"
                    dataKey="units"
                    stroke="url(#lineGlow)"
                    strokeWidth={3.5}
                    dot={{ r: 4, fill: '#0f172a', stroke: '#67e8f9', strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: '#ffffff', stroke: '#22d3ee', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="space-y-3">
              {deviceGraph.map((entry) => (
                <DataRow key={entry.name} title={entry.name} value={`${entry.units} units`} tone="cyan" />
              ))}
            </div>
          )}
        </DetailShell>
      )
    }

    if (activeSection === 'devices') {
      return (
        <DetailShell title="Devices Connected" subtitle="Control Grid" onBack={() => setActiveSection(null)}>
          <div className="grid grid-cols-2 gap-4">
            {appliances.map((appliance) => (
              <button
                key={appliance.id}
                type="button"
                onClick={() => handleToggle(appliance.id)}
                className="rounded-3xl border border-cyan-400/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-5 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:border-cyan-300/25 hover:bg-white/10 hover:shadow-[0_0_28px_rgba(34,211,238,0.12),inset_0_1px_0_rgba(255,255,255,0.06)]"
              >
                <p className="text-lg font-semibold text-white">{appliance.name}</p>
                <p className="mt-3 font-['Space_Grotesk'] text-2xl font-bold text-cyan-200">
                  {Math.round(appliance.currentLoad * 10)} units
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <p className="text-sm text-slate-400">{appliance.isOn ? 'Tap to switch OFF' : 'Tap to switch ON'}</p>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                      appliance.isOn ? 'bg-emerald-400/15 text-emerald-300' : 'bg-white/8 text-slate-400'
                    }`}
                  >
                    {appliance.isOn ? 'Online' : 'Idle'}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </DetailShell>
      )
    }

    if (activeSection === 'sensors') {
      return (
        <DetailShell title="Sensor Connections" subtitle="IoT Nodes" onBack={() => setActiveSection(null)}>
          <div className="space-y-3">
            {sensorData.map((entry) => (
              <DataRow key={entry.name} title={entry.name} value={`${entry.status} • ${entry.node}`} tone="cyan" />
            ))}
          </div>
        </DetailShell>
      )
    }

    if (activeSection === 'bill') {
      return (
        <DetailShell
          title="Monthly Bill"
          subtitle="Prediction Flow"
          onBack={() => setActiveSection(null)}
          tabs
          tabValue={modes.bill}
          onTabChange={(value) => setModes((current) => ({ ...current, bill: value }))}
        >
          {modes.bill === 'graphical' ? (
            <div className="space-y-4">
              <DataRow title="Predicted bill" value={`Rs ${simulation.predictedBill}`} tone="amber" />
              <DataRow title="Predicted units" value={`${simulation.predictedUnits.toFixed(1)} units`} tone="pink" />
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-slate-300">
                Formula:
                <br />
                Predicted units = daily usage x 30
                <br />
                Bill = units x Rs 6
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {monthlyData.map((entry) => (
                <DataRow key={entry.month} title={entry.month} value={`Rs ${entry.bill}`} tone="amber" />
              ))}
            </div>
          )}
        </DetailShell>
      )
    }

    if (activeSection === 'suggestions') {
      return (
        <DetailShell title="Suggestions" subtitle="Reduce Power" onBack={() => setActiveSection(null)}>
          <div className="space-y-3">
            {simulation.suggestions.map((suggestion) => (
              <div
                key={suggestion}
                className="rounded-2xl border border-cyan-400/10 bg-[linear-gradient(180deg,rgba(34,211,238,0.10),rgba(255,255,255,0.03))] p-4 text-sm leading-6 text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                {suggestion}
              </div>
            ))}
          </div>
        </DetailShell>
      )
    }

    if (activeSection === 'alerts') {
      return (
        <DetailShell title="Smart Alerts" subtitle="System Notices" onBack={() => setActiveSection(null)}>
          <div className="space-y-3">
            {simulation.alerts.map((alert) => (
              <div
                key={alert.id}
                className="rounded-2xl border border-rose-400/20 bg-[linear-gradient(180deg,rgba(251,113,133,0.14),rgba(251,113,133,0.06))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
              >
                <p className="font-semibold text-white">{alert.title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">{alert.detail}</p>
              </div>
            ))}
          </div>
        </DetailShell>
      )
    }

    if (activeSection === 'notifications') {
      return (
        <DetailShell title="Notifications" subtitle="Usage Updates" onBack={() => setActiveSection(null)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <DataRow title="This month" value={`${currentMonthUnits} units`} tone="amber" />
              <DataRow title="Notifications" value={`${notifications.length} active`} tone="cyan" />
            </div>
            <div className="space-y-3">
              {notifications.map((item) => (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] ${
                    item.tone === 'amber'
                      ? 'border-amber-400/20 bg-[linear-gradient(180deg,rgba(251,191,36,0.14),rgba(251,191,36,0.05))]'
                      : item.tone === 'pink'
                        ? 'border-fuchsia-400/20 bg-[linear-gradient(180deg,rgba(217,70,239,0.14),rgba(217,70,239,0.05))]'
                        : 'border-cyan-400/20 bg-[linear-gradient(180deg,rgba(34,211,238,0.14),rgba(34,211,238,0.05))]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">{item.title}</p>
                      <p className="mt-2 text-sm leading-6 text-slate-200">{item.detail}</p>
                    </div>
                    <BellRing
                      size={18}
                      className={
                        item.tone === 'amber'
                          ? 'text-amber-300'
                          : item.tone === 'pink'
                            ? 'text-fuchsia-300'
                            : 'text-cyan-300'
                      }
                    />
                  </div>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-slate-400">{item.meta}</p>
                </div>
              ))}
            </div>
          </div>
        </DetailShell>
      )
    }

    if (activeSection === 'settings') {
      return (
        <DetailShell title="Settings" subtitle="App Preferences" onBack={() => setActiveSection(null)}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <DataRow title="Notifications" value="Enabled" tone="cyan" />
              <DataRow title="Theme" value="Digital Dark" tone="pink" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <DataRow title="Data refresh" value="Every 3 sec" tone="amber" />
              <DataRow title="Region" value="India" />
            </div>
            <div className="space-y-3">
              <div className="rounded-2xl border border-cyan-400/10 bg-[linear-gradient(180deg,rgba(34,211,238,0.10),rgba(255,255,255,0.03))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl border border-cyan-400/15 bg-cyan-400/10 p-3 text-cyan-100">
                    <BellRing size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Push Notifications</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      High usage alerts, abnormal device consumption, and bill reminders are active.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-cyan-400/10 bg-[linear-gradient(180deg,rgba(99,102,241,0.10),rgba(255,255,255,0.03))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl border border-indigo-400/15 bg-indigo-400/10 p-3 text-indigo-100">
                    <Smartphone size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Device Preferences</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      Mobile optimized layout, live sync, and smart controls are configured for this device.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-cyan-400/10 bg-[linear-gradient(180deg,rgba(74,222,128,0.10),rgba(255,255,255,0.03))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl border border-emerald-400/15 bg-emerald-400/10 p-3 text-emerald-100">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Privacy & Security</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      Two-step access, encrypted telemetry, and secure cloud sync are enabled.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DetailShell>
      )
    }

    if (activeSection === 'profile') {
      return (
        <DetailShell title="Profile" subtitle="Account Overview" onBack={() => setActiveSection(null)}>
          <div className="space-y-4">
            <div className="rounded-3xl border border-cyan-400/10 bg-[linear-gradient(135deg,rgba(34,211,238,0.16),rgba(14,165,233,0.05))] p-5 shadow-[0_0_28px_rgba(34,211,238,0.08),inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-slate-950/50 text-cyan-100">
                  <UserCircle2 size={36} />
                </div>
                <div>
                  <p className="font-['Space_Grotesk'] text-2xl font-semibold text-white">Haresh Korada</p>
                  <p className="mt-1 text-sm text-slate-300">ELEKTRON Project Admin</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <DataRow title="Homes linked" value="1" tone="cyan" />
              <DataRow title="Devices tracked" value={`${appliances.length}`} tone="pink" />
            </div>
            <div className="space-y-3">
              <DataRow title="Email" value="haresh@elektron.app" tone="slate" />
              <DataRow title="Phone" value="+91 98765 43210" tone="slate" />
              <DataRow title="Role" value="Energy Monitoring Owner" tone="cyan" />
            </div>
            <div className="grid grid-cols-1 gap-3">
              <div className="rounded-2xl border border-cyan-400/10 bg-white/5 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 text-cyan-200" size={18} />
                  <div>
                    <p className="font-semibold text-white">Contact</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      Main account used for smart energy reports, monthly summaries, and alert notifications.
                    </p>
                  </div>
                </div>
              </div>
              <div className="rounded-2xl border border-cyan-400/10 bg-white/5 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 text-cyan-200" size={18} />
                  <div>
                    <p className="font-semibold text-white">Location</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      St. Mary&apos;s Tech Campus Demo Home, connected for live smart-home energy simulation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DetailShell>
      )
    }

    return null
  }

  return (
    <main className="relative flex min-h-[100dvh] items-stretch justify-center overflow-hidden bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.10),transparent_30%),linear-gradient(180deg,rgba(30,41,59,0.86),rgba(6,10,22,0.98))] px-0 py-0 sm:items-center sm:px-4 sm:py-4">
      <div className="absolute inset-0 -z-10 bg-grid opacity-80" />
      <div className="mx-auto w-full max-w-[430px] sm:max-w-[430px]">
        <div className="h-[100dvh] max-h-[100dvh] w-full overflow-hidden border-0 bg-transparent px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))] sm:aspect-[393/852] sm:h-[calc(100vh-2rem)] sm:max-h-[calc(100vh-2rem)] sm:rounded-[2.3rem] sm:border sm:border-white/10 sm:bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.10),transparent_30%),linear-gradient(180deg,rgba(30,41,59,0.86),rgba(6,10,22,0.98))] sm:p-4">
            {!activeSection ? (
              <div className="flex h-full min-h-0 flex-col">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">ELEKTRON</p>
                    <h1 className="mt-1 font-['Space_Grotesk'] text-2xl font-bold text-white">Smart Energy</h1>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                        Grid Stable
                      </span>
                      <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-300">
                        Live Sync
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSection('notifications')}
                    className="relative rounded-2xl border border-cyan-400/10 bg-white/5 p-3 text-slate-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-200 hover:scale-105 hover:border-cyan-300/30 hover:text-cyan-100 hover:shadow-[0_0_24px_rgba(34,211,238,0.14)]"
                  >
                    <BellRing size={18} />
                    {notifications.length ? (
                      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border border-slate-950/40 bg-rose-500 px-1 text-[10px] font-semibold text-white">
                        {notifications.length}
                      </span>
                    ) : null}
                  </button>
                </div>

                <div className="relative mb-5 overflow-hidden rounded-3xl border border-cyan-400/20 bg-[linear-gradient(135deg,rgba(34,211,238,0.18),rgba(14,165,233,0.06))] p-4 shadow-[0_0_32px_rgba(34,211,238,0.08),inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <div className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-cyan-300/10 blur-2xl" />
                  <div className="absolute bottom-0 right-0 h-16 w-28 bg-gradient-to-l from-cyan-300/10 to-transparent" />
                  <div className="relative flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-cyan-100/70">Live status</p>
                      <p className="mt-2 font-['Space_Grotesk'] text-3xl font-bold text-white">
                        {simulation.totalLoad.toFixed(2)} kW
                      </p>
                      <div className="mt-4 flex items-end gap-1.5">
                        {[28, 44, 36, 58, 48, 66, 52].map((height, index) => (
                          <span
                            key={height}
                            className={`w-2 rounded-full ${
                              index % 3 === 0 ? 'bg-cyan-300/90' : index % 3 === 1 ? 'bg-sky-400/80' : 'bg-emerald-300/80'
                            }`}
                            style={{ height: `${height / 2}px` }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="space-y-3 text-right">
                      <div>
                        <p className="text-xs uppercase tracking-[0.18em] text-slate-400">Devices</p>
                        <p className="mt-2 text-lg font-semibold text-white">{simulation.activeDevices} active</p>
                      </div>
                      <div className="rounded-2xl border border-white/10 bg-slate-950/40 px-3 py-2">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400">Efficiency</p>
                        <p className="mt-1 font-['Space_Grotesk'] text-xl font-bold text-white">
                          {simulation.efficiencyScore}%
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto pr-1">
                  <div className="grid grid-cols-2 gap-3">
                    {sectionTiles.map((tile) => {
                      const Icon = tile.icon
                      return (
                        <button
                          key={tile.id}
                          type="button"
                          onClick={() => {
                            setActiveSection(tile.id)
                            setSelectedMonth(null)
                          }}
                          className={`${tile.span} ${tile.glow} group rounded-3xl border border-cyan-400/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.03))] p-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:border-cyan-300/30 hover:bg-white/10 hover:shadow-[0_0_34px_rgba(34,211,238,0.14)]`}
                        >
                          <div className={`flex h-full flex-col justify-between rounded-[1.35rem] bg-gradient-to-br ${tile.accent} ${tile.span === 'col-span-2' ? 'min-h-[136px]' : 'min-h-[118px]'} p-1`}>
                            <div className="flex h-full flex-col justify-between rounded-[1.15rem] bg-[linear-gradient(180deg,rgba(7,15,32,0.82),rgba(10,18,36,0.92))] p-3 transition duration-200 group-hover:bg-[linear-gradient(180deg,rgba(10,20,42,0.88),rgba(12,22,44,0.96))]">
                              <div className="flex items-start justify-between">
                                <div className="w-fit rounded-2xl border border-cyan-400/10 bg-slate-950/70 p-3 text-slate-100 shadow-[0_0_20px_rgba(56,189,248,0.05)] transition duration-200 group-hover:scale-110 group-hover:border-cyan-300/30 group-hover:shadow-[0_0_24px_rgba(34,211,238,0.16)]">
                                  <Icon size={20} />
                                </div>
                                <span className="rounded-full border border-white/8 bg-white/5 px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-slate-400 transition duration-200 group-hover:border-cyan-300/20 group-hover:bg-cyan-400/10 group-hover:text-cyan-200">
                                  Open
                                </span>
                              </div>
                              <div>
                                <p className="text-sm font-semibold leading-5 text-white transition group-hover:text-cyan-50">{tile.title}</p>
                                <p className="mt-1 text-xs text-slate-400 transition group-hover:text-slate-300">{tile.subtitle}</p>
                              </div>
                            </div>
                          </div>
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between rounded-3xl border border-cyan-400/10 bg-black/20 px-5 py-3 text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMonth(null)
                      setSelectedMonthDay(null)
                      setSelectedDailyDay(null)
                      setActiveSection('settings')
                    }}
                    className="rounded-2xl p-1 transition duration-200 hover:scale-110 hover:text-cyan-200"
                  >
                    <Settings size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMonth(null)
                      setSelectedMonthDay(null)
                      setSelectedDailyDay(null)
                      setActiveSection(null)
                    }}
                    className="rounded-2xl p-1 text-white transition duration-200 hover:scale-110 hover:text-cyan-200"
                  >
                    <Home size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMonth(null)
                      setSelectedMonthDay(null)
                      setSelectedDailyDay(null)
                      setActiveSection('profile')
                    }}
                    className="rounded-2xl p-1 transition duration-200 hover:scale-110 hover:text-cyan-200"
                  >
                    <UserCircle2 size={22} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex h-full min-h-0 flex-col">
                <div className="mb-4 flex items-center justify-between rounded-3xl border border-cyan-400/10 bg-black/20 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Wifi size={16} />
                    <span className="text-xs uppercase tracking-[0.18em]">Live</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Cpu size={16} />
                    <span className="text-xs uppercase tracking-[0.18em]">IoT</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <Sparkles size={16} />
                    <span className="text-xs uppercase tracking-[0.18em]">Active</span>
                  </div>
                </div>
                <div className="min-h-0 flex-1">{renderSection()}</div>
              </div>
            )}
        </div>
      </div>
    </main>
  )
}

export default Dashboard
