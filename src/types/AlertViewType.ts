export interface PatientAlertsViewType {
  alertId: string
  type: string
  message: string
  status: string
  date: string
  time: string
  name: string
}

export type PatientAlertsViewDataIndex = keyof PatientAlertsViewType
