import { createSlice } from '@reduxjs/toolkit'

const analysisSlice = createSlice({
  name: 'analysis',
  initialState: { text: '', error: '' },
  reducers: {
    setAnalysis(state, action) {
      state.text = action.payload
      state.error = ''
    },
    setAnalysisError(state, action) {
      state.error = action.payload
      state.text = ''
    },
    clearAnalysis(state) {
      state.text = ''
      state.error = ''
    },
  },
})

export const { setAnalysis, setAnalysisError, clearAnalysis } = analysisSlice.actions
export default analysisSlice.reducer
