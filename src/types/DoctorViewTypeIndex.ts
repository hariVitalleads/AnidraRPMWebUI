export interface DoctorViewType {
  key: React.Key
  doctorKey: string
  id: string
  name: string
  supervisor: string
  phone: string
  email: string
  status: 'Y' | 'N'
}

export type DoctorViewTypeIndex = keyof DoctorViewType
