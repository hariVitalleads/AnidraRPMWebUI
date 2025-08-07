export type PatientRecordedEcgWindowType = { 
  start_time: number
  end_time: number
  id: string
  snapShotId: string
}

export type PatientRecordedEcgWindowEntityType = {
  key: string
  patientRecordedEcgWindow: PatientRecordedEcgWindowType[]
}

export type PatientRecordedEcgWindowReducerType = {
  ids: [string]
  entities: Record<string, PatientRecordedEcgWindowEntityType>
  loading: boolean
  error: any
  success: any
}
