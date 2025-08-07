export type PatientAlertDataType = {
  alertId: string
  type: 'Warning' | 'Critical' | 'Urgent'
  message: string
  status: string
  createTimestamp: string
  patient: NameType
}

type NameType = {
  title: string
  firstName: string
  middleName: string
  lastName: string
}

export type PatientAlertsResponseType = {
  alerts: PatientAlertDataType[]
  status: string
}

type TotalAlerts = {
  patientKey: string
  totalAlertsLast12h: number
}

export type TotalAlertsLast12hResponseType = {
  alerts: TotalAlerts[]
  status: string
}
