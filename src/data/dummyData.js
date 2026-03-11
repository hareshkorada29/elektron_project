export const applianceCatalog = [
  {
    id: 'ac',
    name: 'AC',
    icon: 'Snowflake',
    baseLoad: 1.8,
    peakLoad: 2.6,
    standbyLoad: 0.05,
    accent: '#38bdf8',
  },
  {
    id: 'heater',
    name: 'Heater',
    icon: 'Flame',
    baseLoad: 1.4,
    peakLoad: 2.3,
    standbyLoad: 0.04,
    accent: '#fb7185',
  },
  {
    id: 'tv',
    name: 'TV',
    icon: 'Tv',
    baseLoad: 0.16,
    peakLoad: 0.24,
    standbyLoad: 0.03,
    accent: '#a78bfa',
  },
  {
    id: 'washing-machine',
    name: 'Washing Machine',
    icon: 'RefreshCw',
    baseLoad: 0.7,
    peakLoad: 1.4,
    standbyLoad: 0.02,
    accent: '#f59e0b',
  },
  {
    id: 'lights',
    name: 'Lights',
    icon: 'Lightbulb',
    baseLoad: 0.2,
    peakLoad: 0.35,
    standbyLoad: 0.02,
    accent: '#22c55e',
  },
]

export const defaultDeviceStates = {
  ac: true,
  heater: false,
  tv: true,
  'washing-machine': false,
  lights: true,
}

export const baseSuggestions = [
  'Reduce AC usage during afternoon peak hours to lower your bill.',
  'Run the washing machine during off-peak hours for better efficiency.',
  'Turn off unused lighting zones when daylight is available.',
  'Set appliance schedules to avoid overlapping heavy loads.',
]
