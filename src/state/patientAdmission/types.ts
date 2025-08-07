export type Patient = {
  patientKey: string
  patientId: string
  bed_ward: string
  dob: string
  title: string
  firstName: string
  lastName: string
  status: 'Y' | 'N'
  emergencyPhone: string
  emergencyPhone2: string
  emergencyContact: string
  emailId: string
  sex: string
  admissionDate: string
  age: Number
  assignedDoctor: string
}

type PatientNameType = {
  title: string
  firstName: string
  middleName: string
  lastName: string
}

type AddressType = {
  line1: string
  line2: string
  line3: string
  line4: string
  city: string
  state: string
  zipCode: number
  country: string
}

type EmergencyContactType = {
  name: string
  phone: string
  phone2: string
  relationship: string
}

export type AssignedDoctorNameType = {
  title: string
  firstName: string
  lastName: string
}

type PatientType = {
  key: string
  id: string
  status: string
  name: PatientNameType
  sex: string
  dob: string
  age: string
}

export type AdmissionType = {
  admissionKey: string
  doa: string
  ward: string
  bed: string
  patient: PatientType
  address: AddressType
  emergencyContact: EmergencyContactType
  assignedDoctorName: AssignedDoctorNameType
}

export type PatientAdmissionsReducerType = {
  ids: [string]
  entities: Record<string, AdmissionType>
  loading: boolean
  error: any
  success: any
}
