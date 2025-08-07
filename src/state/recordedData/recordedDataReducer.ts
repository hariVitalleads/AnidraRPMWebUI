import {
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit'
import { State } from '../../types/StateType'
import { PatientRecordedDataEntityType } from './types'

const recordedDataAdapter = createEntityAdapter<PatientRecordedDataEntityType>({
  selectId: (alert) => alert.key,
})

let definedProps: { error: any; loading: boolean; success: any } = {
  error: null,
  loading: false,
  success: null,
}

export type GetRecordedDataActionType = {
  patientKey: string
  startTime: number
  endTime: number
}

const initialState = recordedDataAdapter.getInitialState(definedProps)

const recordedDataSlice = createSlice({
  name: 'recordedData',
  initialState: initialState,
  reducers: {
    getPatientRecordedData: (
      state,
      action: PayloadAction<GetRecordedDataActionType>
    ) => {
      state.loading = true
    },
    addPatientRecordedData: (
      state,
      action: PayloadAction<PatientRecordedDataEntityType>
    ) => {
      state.loading = false
      recordedDataAdapter.removeOne(state, action.payload.key)
      recordedDataAdapter.addOne(state, action.payload)
    },
    errorPatientRecordedData: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const {
  addPatientRecordedData,
  errorPatientRecordedData,
  getPatientRecordedData,
} = recordedDataSlice.actions

export default recordedDataSlice.reducer

const { selectById } = recordedDataAdapter.getSelectors()

export const selectPatientRecordedDataByKey = (key: string) =>
  createSelector(
    (state: State) => state.patientRecordedDataState,
    (patientRecordedData) => selectById(patientRecordedData, key)
  )
