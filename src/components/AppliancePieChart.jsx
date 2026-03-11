import { PieChart as PieChartIcon } from 'lucide-react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

function AppliancePieChart({ appliances }) {
  const chartData = Object.values(appliances).map((appliance) => ({
    name: appliance.name,
    value: appliance.cumulativeUsage,
    color: appliance.accent,
  }))

  return (
    <div className="rounded-3xl border border-slate-800/90 bg-slate-950/75 p-6 shadow-neon backdrop-blur-xl">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-emerald-300">Appliance Mix</p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold text-white">
            Energy Usage Split
          </h2>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-slate-100">
          <PieChartIcon size={20} />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr] xl:items-center">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                innerRadius={72}
                outerRadius={102}
                paddingAngle={4}
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#020617',
                  border: '1px solid rgba(74, 222, 128, 0.18)',
                  borderRadius: '18px',
                  color: '#e2e8f0',
                }}
                formatter={(value) => [`${Number(value).toFixed(2)} kWh`, 'Usage']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          {chartData.map((entry) => (
            <div
              key={entry.name}
              className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm font-medium text-slate-100">{entry.name}</span>
              </div>
              <span className="text-sm text-slate-300">{entry.value.toFixed(2)} kWh</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AppliancePieChart
