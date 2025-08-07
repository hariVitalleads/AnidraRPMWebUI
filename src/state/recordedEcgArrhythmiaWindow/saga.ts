import { PayloadAction } from '@reduxjs/toolkit'
import { SagaIterator } from 'redux-saga'
import { call, fork, put, takeLatest } from 'redux-saga/effects'
import { GET_RECORDED_ECG_ARRHYTHMIA_WINDOW } from './actionTypes'
import { getRecordedEcgArrhythmiaWindow } from './api'
import {
  addPatientRecordedEcgArrhythmiaWindow,
  errorPatientRecordedEcgArrhythmiaWindow,
  getRecordedEcgArrhythmiaWindowActionType,
} from './recordedEcgArrhythmiaWindowReducer'

import { PatientRecordedEcgArrhythmiaWindowEntityType } from './types'

export function* handlePatientRecordedEcgArrhythmiaWindow(
  action: PayloadAction<getRecordedEcgArrhythmiaWindowActionType>
): SagaIterator<void> {
  try {
    const response = yield call(
      getRecordedEcgArrhythmiaWindow,
      action.payload.patientKey,
      action.payload.startTime,
      action.payload.endTime
    )
    const { data } = response
    const modifiedData: PatientRecordedEcgArrhythmiaWindowEntityType = {
      key: action.payload.patientKey,
      patientRecordedEcgArrhythmiaWindow: data.data,
    }
    yield put(addPatientRecordedEcgArrhythmiaWindow(modifiedData))
  } catch (error: any) {
    const errorMessage =
      error.response?.EcgArrhythmia?.message || error.message || 'Unknown error'
    yield put(errorPatientRecordedEcgArrhythmiaWindow(errorMessage))
  }
}

export function* watcherSaga() {
  yield takeLatest(GET_RECORDED_ECG_ARRHYTHMIA_WINDOW, handlePatientRecordedEcgArrhythmiaWindow)
}

export const recordedEcgArrhythmiaWindowSaga = [fork(watcherSaga)]
