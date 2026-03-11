import {
  Flame,
  Lightbulb,
  RefreshCw,
  Snowflake,
  ToggleLeft,
  ToggleRight,
  Tv,
} from 'lucide-react'

const iconMap = {
  Flame,
  Lightbulb,
  RefreshCw,
  Snowflake,
  Tv,
}

function DeviceControl({ appliances, onToggle }) {
  return (
    <div className="rounded-3xl border border-slate-800/90 bg-slate-950/75 p-6 shadow-neon backdrop-blur-xl">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.24em] text-fuchsia-300">Device Control</p>
        <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold text-white">
          Smart Home Switchboard
        </h2>
      </div>

      <div className="space-y-3">
        {Object.values(appliances).map((appliance) => {
          const Icon = iconMap[appliance.icon]

          return (
            <button
              key={appliance.id}
              type="button"
              onClick={() => onToggle(appliance.id)}
              className="flex w-full items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-left transition hover:border-cyan-300/30 hover:bg-white/10"
            >
              <div className="flex items-center gap-4">
                <div
                  className="rounded-2xl p-3"
                  style={{ backgroundColor: `${appliance.accent}22`, color: appliance.accent }}
                >
                  <Icon size={20} />
                </div>
                <div>
                  <p className="font-medium text-white">{appliance.name}</p>
                  <p className="text-sm text-slate-400">
                    {appliance.currentLoad.toFixed(2)} kW {appliance.isOn ? 'live load' : 'standby'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
                    appliance.isOn
                      ? 'bg-emerald-400/15 text-emerald-300'
                      : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {appliance.isOn ? 'ON' : 'OFF'}
                </span>
                {appliance.isOn ? (
                  <ToggleRight className="text-emerald-300" size={28} />
                ) : (
                  <ToggleLeft className="text-slate-500" size={28} />
                )}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default DeviceControl
