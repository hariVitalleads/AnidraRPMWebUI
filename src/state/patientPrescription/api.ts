import { GET_API_TOKEN, API_BASE_URL } from '../../constants/apiConstants'
import axios from '../../helpers/Axios'
const baseUrl = API_BASE_URL

export const getPatientPrescriptionsData = async (
  patientKey: string
): Promise<object> => {
  return axios({
    method: 'get',
    baseURL: baseUrl,
    url: `/api/rpmweb/prescriptions/${patientKey}`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const addPatientPrescriptionData = async (
  patientKey: string,
  prescriptionText: string
): Promise<object> => {
  return axios({
    method: 'post',
    baseURL: baseUrl,
    url: `/api/rpmweb/prescription`,
    data: {
      patientKey: patientKey,
      prescriptionText: prescriptionText,
    },
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const deletePatientPrescriptionData = async (
  id: string
): Promise<object> => {
  return axios({
    method: 'delete',
    baseURL: baseUrl,
    url: `/api/rpmweb/prescription/${id}`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}
