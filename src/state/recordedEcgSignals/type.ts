export type EcgSignal = {
  position: number
  value: number
  id: string
}

export type EcgSignalResponse = {
  status: string,
  data: EcgSignal[]
}

export type EcgSignalTransformedResponse = {
  status: string,
  signals: EcgSignal[]
}
