export type Prescription = {
  prescriptionId: string
  prescriptionText: string
  prescriptionDate: string
}

export type PatientPrescription = {
  key: string
  prescriptions: Prescription[]
}

export type PatientPrescriptionReducerType = {
  ids: [string]
  entities: Record<string, PatientPrescription>
  loading: boolean
  error: any
  success: any
}
