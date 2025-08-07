export interface NurseViewType {
  key: React.Key
  nurseKey: string
  id: string
  name: string
  supervisor: string
  phone: string
  secPhone: string
  email: string
  status: 'Y' | 'N'
}

export type NurseViewTypeIndex = keyof NurseViewType
