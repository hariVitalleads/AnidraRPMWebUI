export type AddsDataType = {
  createTimestamp: Date
  createTimestampSeconds?: number
  resp: number | null
  spo2: number | null
  pr: number | null
  temp: number | null
  dia: number | null
  sys: number | null
  urine: string | null
  consc: string | null
  pain: number | null
}

export type AddsDataEntityType = {
  key: string
  addsData: AddsDataType[]
}

export type AddsDataReducerType = {
  ids: [string]
  entities: Record<string, AddsDataEntityType>
  loading: boolean
  error: any
  success: any
}

export type GetAddsDataActionType = {
  patientKey: string
  startTime: number
  endTime: number
}