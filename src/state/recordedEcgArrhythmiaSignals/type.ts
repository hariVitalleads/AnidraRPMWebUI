export type EcgArrhythmiaSignal = {
  position: number
  value: number
}

export type EcgArrhythmiaSignalResponse = {
  data: {
    frequency: number
    signals: EcgArrhythmiaSignal[]
  }
}
