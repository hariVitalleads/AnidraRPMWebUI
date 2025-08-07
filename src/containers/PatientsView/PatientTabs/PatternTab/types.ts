import dayjs from "dayjs"

export type PatternTabPropsType = {
  patientKey: string
  patientId: string
  patientFirstName: string
  patientLastName: string
}

export type CustomLegendPropsType = {
  payload: any
  svgPatternMap: Map<string, string[]>
}

export type ResponseEntityType = {
  pattern: string
  time: number
  mews: number
  rank: number
  clinicalAction: string
}
export type ResponseDataType = ResponseEntityType[]

export type RequestType = {
  startTime: number
  endTime: number
  patientKey: string
}

export type TimeType = {
  startTime: dayjs.Dayjs
  endTime: dayjs.Dayjs
}

export type DataPointType = {
  svgPattern: string | undefined
  pattern: string
  time: number
  rank: number
  priority: number
}

export type TimeSliderDefaultsType = {
  startHour: number
  endHour: number
}
