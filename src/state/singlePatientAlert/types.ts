export type SinglePatientAlertDataType = {
  alertId: string
  type: 'Warning' | 'Critical' | 'Urgent'
  message: string
  status: string
  createTimestamp: string
}

export type SinglePatientAlertType = {
  key: string
  patientAlertData: SinglePatientAlertDataType[]
}

export type SinglePatientAlertReducerType = {
  ids: [string]
  entities: Record<string, SinglePatientAlertType>
  loading: boolean
  error: any
  success: any
}
