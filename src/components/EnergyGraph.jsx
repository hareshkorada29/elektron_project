import { ActivitySquare } from 'lucide-react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function EnergyGraph({ history, totalLoad }) {
  return (
    <div className="rounded-3xl border border-slate-800/90 bg-slate-950/75 p-6 shadow-neon backdrop-blur-xl">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-300">Live Monitoring</p>
          <h2 className="mt-2 font-['Space_Grotesk'] text-2xl font-semibold text-white">
            Real-time Energy Flow
          </h2>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3">
          <ActivitySquare className="text-cyan-300" size={20} />
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-cyan-100/70">Current Draw</p>
            <p className="font-['Space_Grotesk'] text-xl font-semibold text-white">
              {totalLoad.toFixed(2)} kW
            </p>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history}>
            <defs>
              <linearGradient id="energyStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#4ade80" />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" vertical={false} />
            <XAxis
              dataKey="time"
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
              minTickGap={28}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              stroke="#64748b"
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value} kW`}
              tick={{ fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#020617',
                border: '1px solid rgba(34, 211, 238, 0.18)',
                borderRadius: '18px',
                color: '#e2e8f0',
              }}
              formatter={(value) => [`${value} kW`, 'Usage']}
            />
            <Line
              type="monotone"
              dataKey="usage"
              stroke="url(#energyStroke)"
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 0, fill: '#f8fafc' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default EnergyGraph
