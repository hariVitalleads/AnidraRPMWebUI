import { GET_API_TOKEN, API_BASE_URL } from '../../constants/apiConstants'
import axios from '../../helpers/Axios'

export const getVisualizationData = async (
    patientKey: string,
    startTime: number,
    endTime: number
  ): Promise<Object> => {
    return axios({
      method: 'get',
      // baseURL: "http://localhost:8080/Anidra-2.6.2-Aus",
      baseURL: API_BASE_URL,
      url: `/api/rpmweb/sensors/visualization/${patientKey}/${startTime}/${endTime}`,
      headers: {
        Authorization: `Bearer ${GET_API_TOKEN()}`,
      },
    })
  }
  