export type AlertConfiguration = {
  firstAlertNurseKey: string
  firstNumber: string
  escalationAlertNurseKey: string
  secondNumber: string
  firstAlertDoctorKey: string
  doctorNumber: string
}

export type PatientAlertConfiguration = {
  patientKey: string
  alertConfiguration: AlertConfiguration
}

export type PatientAlertConfigurationReducerType = {
  ids: [string]
  entities: Record<string, PatientAlertConfiguration>
  loading: boolean
  error: any
  success: any
}
