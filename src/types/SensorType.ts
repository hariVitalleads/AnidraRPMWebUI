export type VitalsSocketData = {
  dia: string
  pr: string
  resp: string
  sakey: string
  sid: string
  spo2: string
  sys: string
  temp: string
  time: string
}

export type Vitals = {
  dia: number
  pr: number
  resp: number
  sakey: number
  sid: number
  spo2: number
  sys: number
  temp: number
  spo2Score: number
  prScore: number
  respScore: number
  tempScore: number
  bpScore: number
  mews: number
  time: string
}

export type MewsChartData = Pick<Vitals, 'mews' | 'time'>
export type BpChartData = Pick<Vitals, 'sys' | 'time' | 'dia' | 'bpScore'>
export type PrChartData = Pick<Vitals, 'pr' | 'prScore' | 'time'>
export type TempChartData = Pick<Vitals, 'temp' | 'tempScore' | 'time'>
export type Spo2ChartData = Pick<Vitals, 'spo2' | 'spo2Score' | 'time'>
export type RespChartData = Pick<Vitals, 'resp' | 'respScore' | 'time'>
export type VitalsChartData = {
  mews: MewsChartData[]
  bp: BpChartData[]
  pr: PrChartData[]
  temp: TempChartData[]
  spo2: Spo2ChartData[]
  resp: RespChartData[]
}

export type RecordedSensorDataForCsv = {
  patientKey: string
  spo2: number
  respRate: number
  pulseRate: number
  temperature: number
  diaPressure: number
  sysPressure: number
  createTimestamp: string
}

export type RecordedSensorDataForCsvResponse = {
  sensorData: RecordedSensorDataForCsv[]
  status: string
}

export type EcgSocketData = {
  signals: EcgSignal[]
  detected: boolean
  time: string
}

export type EcgSignal = {
  value: number
  time: number
}
