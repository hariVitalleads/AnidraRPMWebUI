export type PatientRecordedDataType = {
  patientKey: string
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
  createTimestamp: string
}

export type PatientRecordedDataEntityType = {
  key: string
  patientRecordedData: PatientRecordedDataType[]
}

export type PatientRecordedDataReducerType = {
  ids: [string]
  entities: Record<string, PatientRecordedDataEntityType>
  loading: boolean
  error: any
  success: any
}
