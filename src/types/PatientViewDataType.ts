export interface PatientViewDataType {
  key: React.Key
  patientId: string
  patientName: string
  age: number
  gender: string
  dob: string
  patientKey: string
  bed_ward: string
  status: string
  mews: number
  doctor: string
}

export type PatientViewDataIndex = keyof PatientViewDataType
export interface PatientAdmissionViewDataType {
  patientKey: string
  key: React.Key
  patientId: string
  patientName: string
  age: string
  gender: string
  doctor: string
  mews: number
  totalAlertsLast12h: number
}

export type PatientAdmissionViewDataIndex = keyof PatientAdmissionViewDataType
