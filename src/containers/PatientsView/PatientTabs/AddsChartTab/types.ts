export type ChartDataPointType = {
  createTimestamp: Date
  createTimestampSeconds?: number
  respiration: number | null
  resp: number | null
  o2Saturation: number | null
  spo2: number | null
  heartRate: number | null
  pr: number | null
  temperature: number | null
  temp: number | null
  dia: number | null
  sys: number | null
  fourHourUrineOutput: string | null
  urine: number | null
  consciousness: string | null
  consc: number | null
  painValue: number | null
  pain: number | null
}

export type RecordedDataType = {
  patientKey: string
  createTimestamp: string
  mews: number
  spo2Score: number
  spo2: number | null
  prScore: number
  pr: number | null
  respScore: number
  resp: number | null
  tempScore: number
  temp: number | null
  bpScore: number
  dia: number | null
  sys: number | null
}

export type ManualDataType = {
  addsManualKey: string
  patientKey: string
  createTimestamp: number
  painLevel: number
  consciousness: string
  fourHourUrineOutput: string
  urineOutputTimestamp: number
}

export type VitalStatsType = {
  sum: number
  count: number
}

export type RangeDataType = {
  min: number
  max: number
  banded_min: number
  banded_max: number
  color: string
  banded_value?: number
}

export type VitalRangesType = {
  [key: string]: RangeDataType
}

export type ConsciousnessLabelType = 'Unconscious' | 'Pain' | 'Voice' | 'Alert'
export type UrineLabelType = '<= 79' | '80-119' | '120-799' | '>= 800'
export type ConsciousnessUrineValueType = 1 | 2 | 3 | 4

export type AddsChartTabPropsType = {
  patientKey: string
  patientName: string
  patientDOB: string | undefined
  patientAge: number | undefined
  doctorName: string | undefined
}

export type VerticalGeneratorPropsType = {
  width: number
  height: number
  offset: {
    bottom: number
    brushBottom: number
    height: number
    left: number
    right: number
    top: number
    width: number
  }
  xaxis?: Object
}

export type TooltipPropsType = {
  active?: boolean
  payload?: Array<{
    name: string
    value: number | string
    payload: {
      createTimestamp: Date
      respiration: number
      o2Saturation: number
      dia: number
      sys: number
      heartRate: number
      temperature: number
      fourHourUrineOutput: string
      consciousness: string
      painValue: string
    }
  }>
  label?: string
}

export type PrintButtonPropsType = {
  patientName: string
  patientDOB: string | undefined
  patientAge: number | undefined
  doctorName: string | undefined
  hospitalName: string | undefined
  startTime: number
  endTime: number
}

export type VitalMappingType = {
  value: keyof ChartDataPointType
  transform: (v: number ) => number | string | null
}

export type VitalMappingsType = {
  [key: string]: VitalMappingType
}