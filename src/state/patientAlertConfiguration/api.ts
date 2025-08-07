import { GET_API_TOKEN, API_BASE_URL } from '../../constants/apiConstants'
import axios from '../../helpers/Axios'
import { AlertConfiguration } from './types'
const baseUrl = API_BASE_URL

export const getPatientAlertConfigurationData = async (
  patientKey: string
): Promise<object> => {
  return axios({
    method: 'get',
    baseURL: baseUrl,
    url: `/api/rpmweb/alert/config/${patientKey}`,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}

export const addPatientAlertConfigurationData = async (
  patientKey: string,
  alertConfiguration: AlertConfiguration
): Promise<object> => {
  return axios({
    method: 'post',
    baseURL: baseUrl,
    url: `/api/rpmweb/alert/config/${patientKey}`,
    data: alertConfiguration,
    headers: {
      Authorization: `Bearer ${GET_API_TOKEN()}`,
    },
  })
}
