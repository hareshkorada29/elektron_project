import { Activity, BadgeIndianRupee, Gauge, Zap } from 'lucide-react'

const cardConfig = [
  {
    key: 'dailyUsage',
    label: 'Energy Consumed Today',
    icon: Zap,
    accent: 'from-cyan-500/20 to-cyan-400/5',
    border: 'border-cyan-400/20',
    formatter: (value) => `${value.toFixed(2)} kWh`,
  },
  {
    key: 'efficiencyScore',
    label: 'Efficiency Score',
    icon: Gauge,
    accent: 'from-emerald-500/20 to-emerald-400/5',
    border: 'border-emerald-400/20',
    formatter: (value) => `${value}%`,
  },
  {
    key: 'predictedBill',
    label: 'Predicted Monthly Bill',
    icon: BadgeIndianRupee,
    accent: 'from-amber-500/20 to-amber-400/5',
    border: 'border-amber-400/20',
    formatter: (value) => `Rs ${value.toLocaleString()}`,
  },
  {
    key: 'activeDevices',
    label: 'Active Devices',
    icon: Activity,
    accent: 'from-fuchsia-500/20 to-fuchsia-400/5',
    border: 'border-fuchsia-400/20',
    formatter: (value) => `${value} online`,
  },
]

function EnergyCards({ metrics }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cardConfig.map(({ key, label, icon: Icon, accent, border, formatter }) => (
        <div
          key={key}
          className={`rounded-3xl border ${border} bg-gradient-to-br ${accent} p-[1px] shadow-neon`}
        >
          <div className="h-full rounded-[calc(1.5rem-1px)] bg-slate-950/80 p-5 backdrop-blur-xl">
            <div className="mb-5 flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-400">{label}</p>
                <p className="mt-2 font-['Space_Grotesk'] text-3xl font-bold text-white">
                  {formatter(metrics[key])}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-slate-100">
                <Icon size={22} />
              </div>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-emerald-400"
                style={{ width: `${Math.min((metrics.efficiencyScore / 100) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default EnergyCards
