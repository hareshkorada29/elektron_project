import { applianceCatalog, baseSuggestions, defaultDeviceStates } from '../data/dummyData'

const TICK_SECONDS = 3
const HISTORY_POINTS = 18

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)
const randomBetween = (min, max) => Math.random() * (max - min) + min

const buildApplianceState = (deviceStates = defaultDeviceStates) =>
  applianceCatalog.reduce((accumulator, appliance) => {
    accumulator[appliance.id] = {
      ...appliance,
      isOn: Boolean(deviceStates[appliance.id]),
      currentLoad: appliance.standbyLoad,
      runtimeTicks: 0,
      cumulativeUsage: 0.1,
    }
    return accumulator
  }, {})

const formatTimeLabel = (date) =>
  date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

const buildHistorySeed = () => {
  const now = Date.now()
  return Array.from({ length: HISTORY_POINTS }, (_, index) => {
    const pointTime = new Date(now - (HISTORY_POINTS - index - 1) * TICK_SECONDS * 1000)
    return {
      time: formatTimeLabel(pointTime),
      usage: Number(randomBetween(1.4, 3.8).toFixed(2)),
    }
  })
}

const computeAlerts = (appliances, totalLoad, efficiencyScore) => {
  const alerts = []
  const ac = appliances.ac
  const heater = appliances.heater

  if (totalLoad >= 4.8) {
    alerts.push({
      id: 'spike',
      title: 'High power consumption detected',
      detail: `Live demand is ${totalLoad.toFixed(2)} kW. Consider turning off one heavy appliance.`,
      severity: 'critical',
    })
  }

  if (ac.isOn && ac.runtimeTicks >= 6) {
    alerts.push({
      id: 'ac-runtime',
      title: 'AC running continuously',
      detail: 'Cooling has been active for an extended period. Raise the setpoint to save energy.',
      severity: 'warning',
    })
  }

  if (heater.isOn && heater.currentLoad >= heater.baseLoad * 1.28) {
    alerts.push({
      id: 'heater-load',
      title: 'Heater consuming abnormal power',
      detail: `Heater draw is elevated at ${heater.currentLoad.toFixed(2)} kW.`,
      severity: 'critical',
    })
  }

  if (efficiencyScore < 72) {
    alerts.push({
      id: 'efficiency',
      title: 'Efficiency score dropped',
      detail: 'Multiple active devices are pushing the home away from optimal efficiency.',
      severity: 'info',
    })
  }

  if (!alerts.length) {
    alerts.push({
      id: 'stable',
      title: 'System stable',
      detail: 'All connected devices are operating within the expected energy profile.',
      severity: 'stable',
    })
  }

  return alerts
}

const computeSuggestions = (appliances, alerts, dailyUsage) => {
  const dynamic = []

  if (appliances.ac.isOn) {
    dynamic.push('Reduce AC usage to lower electricity bill during high-demand periods.')
  }

  if (appliances['washing-machine'].isOn) {
    dynamic.push('Run washing machine during off-peak hours to flatten the load curve.')
  }

  if (alerts.some((alert) => alert.id === 'heater-load')) {
    dynamic.push('Inspect the heater settings or insulation if heating demand remains unusually high.')
  }

  if (dailyUsage > 18) {
    dynamic.push('Today’s consumption is trending high. Shift non-essential loads to later hours.')
  }

  return [...new Set([...dynamic, ...baseSuggestions])].slice(0, 4)
}

export const createInitialSimulation = () => {
  const appliances = buildApplianceState(defaultDeviceStates)
  return {
    appliances,
    history: buildHistorySeed(),
    totalLoad: 2.74,
    dailyUsage: 12.6,
    efficiencyScore: 84,
    activeDevices: Object.values(appliances).filter((appliance) => appliance.isOn).length,
    predictedUnits: 378,
    predictedBill: 2268,
    alerts: [
      {
        id: 'boot',
        title: 'Simulation active',
        detail: 'Live IoT stream is generating energy data every 3 seconds.',
        severity: 'stable',
      },
    ],
    suggestions: baseSuggestions.slice(0, 4),
  }
}

export const toggleDeviceState = (appliances, deviceId) => ({
  ...appliances,
  [deviceId]: {
    ...appliances[deviceId],
    isOn: !appliances[deviceId].isOn,
    runtimeTicks: !appliances[deviceId].isOn ? appliances[deviceId].runtimeTicks : 0,
  },
})

export const simulateNextState = (previousState) => {
  const appliances = Object.values(previousState.appliances).reduce((accumulator, appliance) => {
    const variance = appliance.isOn
      ? randomBetween(-0.12, appliance.peakLoad - appliance.baseLoad)
      : randomBetween(0, appliance.standbyLoad * 0.4)
    const currentLoad = appliance.isOn
      ? clamp(appliance.baseLoad + variance, appliance.baseLoad * 0.92, appliance.peakLoad)
      : clamp(appliance.standbyLoad + variance, 0, appliance.standbyLoad * 1.5)

    accumulator[appliance.id] = {
      ...appliance,
      currentLoad: Number(currentLoad.toFixed(2)),
      runtimeTicks: appliance.isOn ? appliance.runtimeTicks + 1 : 0,
      cumulativeUsage: Number(
        (appliance.cumulativeUsage + currentLoad * (TICK_SECONDS / 3600)).toFixed(3),
      ),
    }

    return accumulator
  }, {})

  const totalLoad = Number(
    Object.values(appliances)
      .reduce((sum, appliance) => sum + appliance.currentLoad, 0)
      .toFixed(2),
  )
  const dailyUsage = Number((previousState.dailyUsage + totalLoad * (TICK_SECONDS / 3600)).toFixed(2))
  const activeDevices = Object.values(appliances).filter((appliance) => appliance.isOn).length
  const efficiencyScore = Math.round(clamp(100 - totalLoad * 6 - activeDevices * 2.4, 58, 96))
  const predictedUnits = Number((dailyUsage * 30).toFixed(1))
  const predictedBill = Math.round(predictedUnits * 6)
  const history = [
    ...previousState.history.slice(-(HISTORY_POINTS - 1)),
    { time: formatTimeLabel(new Date()), usage: totalLoad },
  ]
  const alerts = computeAlerts(appliances, totalLoad, efficiencyScore)
  const suggestions = computeSuggestions(appliances, alerts, dailyUsage)

  return {
    ...previousState,
    appliances,
    history,
    totalLoad,
    dailyUsage,
    activeDevices,
    efficiencyScore,
    predictedUnits,
    predictedBill,
    alerts,
    suggestions,
  }
}
