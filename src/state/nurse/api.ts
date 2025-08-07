import { GET_API_TOKEN, API_BASE_URL } from '../../constants/apiConstants'
import axios from '../../helpers/Axios'
import { Nurse } from './types'
const baseUrl = API_BASE_URL

export const getNursesData = async (): Promise<object> => {
  return axios({
    method: 'get',
    baseURL: baseUrl,
    url: `/api/rpmweb/nurses`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const getNurseData = async (id?: string): Promise<object> => {
  return axios({
    method: 'get',
    baseURL: baseUrl,
    url: `/api/rpmweb/nurse/${id}`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const addNurseData = async (data: Nurse): Promise<object> => {
  return axios({
    method: 'post',
    baseURL: baseUrl,
    url: `/api/rpmweb/nurse`,
    data: data,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const updateNurseData = async (
  id: string,
  data: Nurse
): Promise<object> => {
  return axios({
    method: 'put',
    baseURL: baseUrl,
    url: `/api/rpmweb/nurse/${id}`,
    data: data,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const deleteNurseData = async (id: string): Promise<object> => {
  return axios({
    method: 'delete',
    baseURL: baseUrl,
    url: `/api/rpmweb/nurse/${id}`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const activateNurseData = async (id: string): Promise<object> => {
  return axios({
    method: 'patch',
    baseURL: baseUrl,
    url: `/api/rpmweb/nurse/${id}/activate`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const changeNurseRoleData = async (
  id: string,
  role: string
): Promise<object> => {
  return axios({
    method: 'patch',
    baseURL: baseUrl,
    url: `/api/rpmweb/nurse/${id}/role`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
    data: {
      isSupervisor: role,
    },
  })
}
