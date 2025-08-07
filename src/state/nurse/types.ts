export type Nurse = {
  nurseKey: string
  nurseId: string
  title: string
  firstName: string
  lastName: string
  phonePrimary: string
  phoneSecondary: string
  emailId: string
  jobTitle: string
  isSupervisor: string
  isActive: 'Y' | 'N'
}

export type NurseDataType = {
  nurseKey: string
  nurseId: string
  title: string
  firstName: string
  lastName: string
  jobTitle: string
  phone1: string
  phone2: string
  email: string
  isSupervisor: string
  isActive: 'Y' | 'N'
  isEditable: boolean
}

export type GetNurseDataType = {
  nurseKey: string
  nurseId: string
  firstName: string
  lastName: string
  title: string
  jobTitle: string
  phone1: string
  phone2: string
  email: string
  isSupervisor: string
  isActive: 'Y' | 'N'
  isEditable: boolean
}

export type NurseReducerType = {
  ids: [string]
  entities: Record<string, Nurse>
  loading: boolean
  error: any
  success: any
}
