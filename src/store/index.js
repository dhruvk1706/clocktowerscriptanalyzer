import { configureStore } from '@reduxjs/toolkit'
import scriptReducer from './scriptSlice'
import analysisReducer from './analysisSlice'
import rolesReducer from './rolesSlice'

export const store = configureStore({
  reducer: {
    script: scriptReducer,
    analysis: analysisReducer,
    roles: rolesReducer,
  },
})
