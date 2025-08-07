export type PatientRecordedEcgArrhythmiaWindowType = {
  created_at: string
  detected: boolean
  end_signal: number
  id: string
  position: number
  pre_detected: boolean | null
  resource_id: string
  rr_avg: number
  rr_iqr: number
  rr_median: number
  rr_range: number
  rr_std: number
  rr_sum: number
  start_signal: number
}

export type PatientRecordedEcgArrhythmiaWindowEntityType = {
  key: string
  patientRecordedEcgArrhythmiaWindow: PatientRecordedEcgArrhythmiaWindowType[]
}

export type PatientRecordedEcgArrhythmiaWindowReducerType = {
  ids: [string]
  entities: Record<string, PatientRecordedEcgArrhythmiaWindowEntityType>
  loading: boolean
  error: any
  success: any
}
