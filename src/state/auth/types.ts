export type authReducerType = {
  userData: UserDataType | null
  loading: boolean
  error: any
  success: any
  token: string | null
  imageUrl: string
}

export type loginDataType = {
  username: string
  password: string
}

export type forgotPasswordDataType = {
  emailId: string
}

export type loginApiData = {
  uk: string
  hk: string
  hn: string
  type: string
  isSupervisor: string
  jobTitle: string
  phonePrimary: string
  phoneSecondary: string
  title: string
  image: string
  firstName: string
  lastName: string
  timezone: string
  roles: Array<{ gn: string }>
  token: string
  status: string
}

export type changePasswordType = {
  oldPassword: string
  newPassword: string
}

export type UserDataType = {
  jobTitle: string | null
  phonePrimary: string
  phoneSecondary: string
  title: string
  firstName: string
  lastName: string
  uk: string
  hk: string
  hospitalName: string
  image: string
}
