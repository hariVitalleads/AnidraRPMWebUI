export type VisualizationDataType = {
  pattern: string
  time: number
  mews: number
  rank: number
  clinicalAction: string
}

// export type VisualizationDataType = {
//   patientKey: string
//   data: VisualizationDataEntryType[]
// }

export type VisualizationDataEntityType = {
  key: string
  visualizationData: VisualizationDataType[]
}

export type VisualizationDataReducerType = {
  ids: [string]
  entities: Record<string, VisualizationDataEntityType>
  loading: boolean
  error: any
  success: any
}

export type GetVisualizationDataActionType = {
  patientKey: string
  startTime: number
  endTime: number
}
