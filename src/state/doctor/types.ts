export type Doctor = {
  did: string
  doctorKey: string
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

export type GetDoctorDataType = {
  doctorKey: string
  doctorId: string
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

export type DoctorReducerType = {
  ids: [string]
  entities: Record<string, Doctor>
  loading: boolean
  error: any
  success: any
}

export type DoctorListType = {
  doctorKey: string
  doctorId: string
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
