export type PatientAdmissionMewsScoreType = {
  admissionKey: string
  patientKey: string
  mewsScore: number
  spo2: number
  resp: number
  pr: number
  temp: number
  bp: number
  createTimestamp: string
  sensorAllocationID: string
  ecg: number
}

export type MewsScoresResponse = {
  mewsScores: PatientAdmissionMewsScoreType[]
  totalPatients: string
  totalOnlinePatients: string
  totalCriticalPatients: string
  totalUrgentPatients: string
  status: string
}
