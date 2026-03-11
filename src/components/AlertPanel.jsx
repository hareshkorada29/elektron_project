import { AlertTriangle, BellRing, ShieldCheck } from 'lucide-react'

const severityClasses = {
  critical: {
    wrapper: 'border-rose-400/20 bg-rose-400/10',
    icon: AlertTriangle,
    iconColor: 'text-rose-300',
  },
  warning: {
    wrapper: 'border-amber-400/20 bg-amber-400/10',
    icon: BellRing,
    iconColor: 'text-amber-300',
  },
  info: {
    wrapper: 'border-sky-400/20 bg-sky-400/10',
    icon: BellRing,
    iconColor: 'text-sky-300',
  },
  stable: {
    wrapper: 'border-emerald-400/20 bg-emerald-400/10',
    icon: ShieldCheck,
    iconColor: 'text-emerald-300',
  },
}

function AlertPanel({ alerts, suggestions }) {
  const showSuggestions = suggestions.length > 0

  return (
    <div className={`grid gap-6 ${showSuggestions ? 'lg:grid-cols-[1.1fr_0.9fr]' : ''}`}>
      <div className="rounded-3xl border border-slate-800/90 bg-slate-950/75 p-6 shadow-neon backdrop-blur-xl">
        <div className="mb-6">
          <p className="text-sm uppercase tracking-[0.24em] text-rose-300">Smart Alerts</p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold text-white">
            System Notifications
          </h2>
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => {
            const config = severityClasses[alert.severity]
            const Icon = config.icon

            return (
              <div
                key={alert.id}
                className={`rounded-2xl border px-4 py-4 ${config.wrapper}`}
              >
                <div className="flex items-start gap-3">
                  <Icon className={config.iconColor} size={20} />
                  <div>
                    <p className="font-medium text-white">{alert.title}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-300">{alert.detail}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {showSuggestions ? (
        <div className="rounded-3xl border border-slate-800/90 bg-slate-950/75 p-6 shadow-neon backdrop-blur-xl">
          <div className="mb-6">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Recommendations</p>
            <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold text-white">
              Energy Saving Suggestions
            </h2>
          </div>

          <div className="space-y-3">
            {suggestions.map((suggestion) => (
              <div
                key={suggestion}
                className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-sm leading-6 text-slate-300"
              >
                {suggestion}
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default AlertPanel
