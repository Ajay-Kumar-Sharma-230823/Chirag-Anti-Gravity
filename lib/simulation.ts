export interface SimulationDataPoint {
  year: number
  fairness: number
  approvalRate: number
  disparity: number
  populationImpact: number
  riskAccumulation: number
}

export interface SimulationSeries {
  name: string
  color: string
  data: SimulationDataPoint[]
  chartKey: keyof SimulationDataPoint
}

function rng(seed: number) {
  let s = seed
  return () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff }
}

export function generateSimulationData(years = 10, threshold = 650, fairnessW = 0.7): SimulationSeries[] {
  const rand = rng(42)
  const baseYear = 2025
  const tf = (700 - threshold) / 100
  const ff = fairnessW
  const configs = [
    { name: 'Fairness Trajectory', color: '#06B6D4', chartKey: 'fairness' as const,
      fn: (t: number) => 10 + t * 45 * ff + (rand() - 0.5) * 12 },
    { name: 'Approval Rate', color: '#22C55E', chartKey: 'approvalRate' as const,
      fn: (t: number) => 15 + t * 55 * tf + (rand() - 0.5) * 10 },
    { name: 'Disparity Evolution', color: '#3B82F6', chartKey: 'disparity' as const,
      fn: (t: number) => 12 + t * 30 * (1 - ff * 0.4) + (rand() - 0.5) * 8 },
    { name: 'Population Impact', color: '#F59E0B', chartKey: 'populationImpact' as const,
      fn: (t: number) => 8 + t * 35 + (rand() - 0.5) * 10 },
    { name: 'Risk Accumulation', color: '#EF4444', chartKey: 'riskAccumulation' as const,
      fn: (t: number) => 5 + t * 20 * (1 - tf * 0.3) + (rand() - 0.5) * 7 },
  ]
  return configs.map(c => ({
    name: c.name, color: c.color, chartKey: c.chartKey,
    data: Array.from({ length: years + 1 }, (_, i) => {
      const t = i / years
      const v = Math.max(0, c.fn(t))
      return { year: baseYear + i, fairness: v, approvalRate: v, disparity: v, populationImpact: v, riskAccumulation: v }
    }),
  }))
}

export function generateFinancialProjection() {
  const rand = rng(99)
  const years = Array.from({ length: 10 }, (_, i) => 2025 + i)
  return [
    { name: 'Revenue Recovery', color: '#22C55E', data: years.map((y, i) => ({ year: y, value: 10 + i * 4.2 + (rand() - 0.5) * 8 })) },
    { name: 'Bias Cost', color: '#EF4444', data: years.map((y, i) => ({ year: y, value: 8 + i * 2.1 + (rand() - 0.5) * 5 })) },
    { name: 'Compliance Cost', color: '#F59E0B', data: years.map((y, i) => ({ year: y, value: 5 + i * 2.8 + (rand() - 0.5) * 4 })) },
    { name: 'Net Benefit', color: '#06B6D4', data: years.map((y, i) => ({ year: y, value: 2 + i * 5.3 + (rand() - 0.5) * 6 })) },
  ]
}
