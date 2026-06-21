import { createSlice } from '@reduxjs/toolkit'

const scriptSlice = createSlice({
  name: 'script',
  initialState: [],
  reducers: {
    toggleRole(state, action) {
      const role = action.payload
      const idx = state.findIndex((r) => r.id === role.id)
      if (idx === -1) state.push(role)
      else state.splice(idx, 1)
    },
    removeRole(state, action) {
      return state.filter((r) => r.id !== action.payload)
    },
  },
})

export const { toggleRole, removeRole } = scriptSlice.actions
export default scriptSlice.reducer
