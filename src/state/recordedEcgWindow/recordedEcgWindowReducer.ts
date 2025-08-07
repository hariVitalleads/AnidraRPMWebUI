import {
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit'
import { State } from '../../types/StateType'
import { PatientRecordedEcgWindowEntityType } from './types'

const recordedEcgWindowAdapter =
  createEntityAdapter<PatientRecordedEcgWindowEntityType>({
    selectId: (record) => record.key,
  })

let definedProps: { error: any; loading: boolean; success: any } = {
  error: null,
  loading: false,
  success: null,
}

export type getRecordedEcgWindowActionType = {
  patientKey: string
  startTime: number
  endTime: number
}

const initialState = recordedEcgWindowAdapter.getInitialState(definedProps)

const recordedEcgWindowSlice = createSlice({
  name: 'recordedEcgWindow',
  initialState: initialState,
  reducers: {
    getPatientRecordedEcgWindow: (
      state,
      action: PayloadAction<getRecordedEcgWindowActionType>
    ) => {
      state.loading = true
    },
    addPatientRecordedEcgWindow: (
      state,
      action: PayloadAction<PatientRecordedEcgWindowEntityType>
    ) => {
      state.loading = false
      recordedEcgWindowAdapter.removeOne(state, action.payload.key)
      recordedEcgWindowAdapter.addOne(state, action.payload)
    },
    errorPatientRecordedEcgWindow: (
      state,
      action: PayloadAction<string | null>
    ) => {
      state.error = action.payload
    },
  },
})

export const {
  addPatientRecordedEcgWindow,
  errorPatientRecordedEcgWindow,
  getPatientRecordedEcgWindow,
} = recordedEcgWindowSlice.actions

export default recordedEcgWindowSlice.reducer

const { selectById } = recordedEcgWindowAdapter.getSelectors()

export const selectPatientRecordedEcgWindowByKey = (key: string) =>
  createSelector(
    (state: State) => state.patientRecordedEcgWindowState,
    (patientRecordedEcgWindow) => selectById(patientRecordedEcgWindow, key)
  )
