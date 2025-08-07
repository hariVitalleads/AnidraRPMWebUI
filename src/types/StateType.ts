import { AddsDataReducerType } from '../state/addsData/types'
import { authReducerType } from '../state/auth/types'
import { DoctorReducerType } from '../state/doctor/types'
import { NurseReducerType } from '../state/nurse/types'
import { PatientReducerType } from '../state/patient/types'
import { PatientAdmissionsReducerType } from '../state/patientAdmission/types'
import { PatientAlertConfigurationReducerType } from '../state/patientAlertConfiguration/types'
import { PatientPrescriptionReducerType } from '../state/patientPrescription/types'
import { PatientSmsLogsReducerType } from '../state/patientSmsLogs/types'
import { PatientRecordedDataReducerType } from '../state/recordedData/types'
import { PatientRecordedEcgWindowReducerType } from '../state/recordedEcgWindow/types'
import { PatientRecordedEcgArrhythmiaWindowReducerType } from '../state/recordedEcgArrhythmiaWindow/types'
import { SinglePatientAlertReducerType } from '../state/singlePatientAlert/types'
import { VisualizationDataReducerType } from '../state/visualizationData/types'

export type State = {
  patientAdmissionDataState: PatientAdmissionsReducerType
  patientDataState: PatientReducerType
  doctorState: DoctorReducerType
  nurseState: NurseReducerType
  singlePatientAlertState: SinglePatientAlertReducerType
  patientSmsLogsState: PatientSmsLogsReducerType
  patientPrescriptionState: PatientPrescriptionReducerType
  authState: authReducerType
  patientRecordedDataState: PatientRecordedDataReducerType
  patientRecordedEcgWindowState: PatientRecordedEcgWindowReducerType
  patientRecordedEcgArrhythmiaWindowState: PatientRecordedEcgArrhythmiaWindowReducerType
  patientAlertConfiguration: PatientAlertConfigurationReducerType
  visualizationDataState: VisualizationDataReducerType
  addsDataState: AddsDataReducerType
}
