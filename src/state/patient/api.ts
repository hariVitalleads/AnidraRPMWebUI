import { GET_API_TOKEN, API_BASE_URL } from '../../constants/apiConstants'
import axios from '../../helpers/Axios'
import { Patient } from './types'
const baseUrl = API_BASE_URL

export const getPatientsData = async (): Promise<object> => {
  return axios({
    method: 'get',
    baseURL: baseUrl,
    url: `/api/rpmweb/patients`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const getPatientData = async (id?: string): Promise<object> => {
  return axios({
    method: 'get',
    baseURL: baseUrl,
    url: `/api/rpmweb/patient/${id}`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const addPatientData = async (data: Patient): Promise<object> => {
  return axios({
    method: 'post',
    baseURL: baseUrl,
    url: `/api/rpmweb/patient`,
    data: data,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const updatePatientData = async (
  id: string,
  data: Patient
): Promise<object> => {
  return axios({
    method: 'put',
    baseURL: baseUrl,
    url: `/api/rpmweb/patient/${id}`,
    data: data,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const deletePatientData = async (id: string): Promise<object> => {
  return axios({
    method: 'delete',
    baseURL: baseUrl,
    url: `/api/rpmweb/patient/${id}`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const activatePatientData = async (id: string): Promise<object> => {
  return axios({
    method: 'patch',
    baseURL: baseUrl,
    url: `/api/rpmweb/patient/${id}/activate`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const getPatientThresholdData = async (id: string): Promise<object> => {
  return axios({
    method: 'get',
    baseURL: baseUrl,
    url: `/api/rpmweb/patient/${id}/threshold`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const updatePatientThresholdData = async (
  id: string,
  data: object
): Promise<object> => {
  return axios({
    method: 'put',
    baseURL: baseUrl,
    url: `/api/rpmweb/patient/${id}/threshold`,
    data: data,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}
