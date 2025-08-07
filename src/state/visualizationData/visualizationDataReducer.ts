import {
  createEntityAdapter,
  createSelector,
  createSlice,
  PayloadAction,
} from '@reduxjs/toolkit'
import { State } from '../../types/StateType'
import {
  VisualizationDataEntityType,
  GetVisualizationDataActionType,
} from './types'

const visualizationDataAdapter =
  createEntityAdapter<VisualizationDataEntityType>({
    selectId: (alert) => alert.key,
  })

let definedProps: { error: any; loading: boolean; success: any } = {
  error: null,
  loading: false,
  success: null,
}

const initialState = visualizationDataAdapter.getInitialState(definedProps)

const visualizationDataSlice = createSlice({
  name: 'visualizationData',
  initialState: initialState,
  reducers: {
    getVisualizationData: (
      state,
      action: PayloadAction<GetVisualizationDataActionType>
    ) => {
      state.loading = true
    },
    addVisualizationData: (
      state,
      action: PayloadAction<VisualizationDataEntityType>
    ) => {
      state.loading = false
      visualizationDataAdapter.removeOne(state, action.payload.key)
      visualizationDataAdapter.addOne(state, action.payload)
    },
    errorVisualizationData: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const {
  addVisualizationData,
  errorVisualizationData,
  getVisualizationData,
} = visualizationDataSlice.actions

export default visualizationDataSlice.reducer

const { selectById } = visualizationDataAdapter.getSelectors()

export const selectVisualizationDataByKey = (key: string) =>
  createSelector(
    (state: State) => state.visualizationDataState,
    (visualizationData) => selectById(visualizationData, key)
  )

export const selectVisualizationDataLoading = (state: State) =>
  state.visualizationDataState.loading
