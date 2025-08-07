export interface ResourceViewType {
  created_at: string
  end_time?: string
  frequency: number
  id: string
  name: string
  noise: number
  overlap: number
  start_time?: string
  total_detects: number
  total_signals: number
  total_windows: number
  type: 'wfdb' | 'csv' | 'live'
}

export interface WindowViewType {
  created_at: string
  detected: boolean
  end_signal: number
  id: string
  position: number
  pre_detected: boolean
  resource_id: string
  rr_avg: number
  rr_iqr: number
  rr_median: number
  rr_range: number
  rr_std: number
  rr_sum: number
  start_signal: number
}
