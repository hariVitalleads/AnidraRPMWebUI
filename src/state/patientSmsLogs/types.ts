export type SmsLogsType = {
  smsId: string
  message: string
  sendTo: string
  sendFrom: string
  createTimestamp: string
}

export type PatientSmsLogsType = {
  key: string
  smsLogs: SmsLogsType[]
}

export type PatientSmsLogsReducerType = {
  ids: [string]
  entities: Record<string, PatientSmsLogsType>
  loading: boolean
  error: any
  success: any
}
