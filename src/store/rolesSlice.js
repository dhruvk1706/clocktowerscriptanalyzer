import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

const ROLES_URL = 'https://raw.githubusercontent.com/bra1n/townsquare/main/src/roles.json'
const VALID_TEAMS = ['townsfolk', 'outsider', 'minion', 'demon']

export const fetchRoles = createAsyncThunk('roles/fetch', async () => {
  const res = await fetch(ROLES_URL)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()
  return data.filter((r) => r.edition === 'tb' && VALID_TEAMS.includes(r.team))
})

const rolesSlice = createSlice({
  name: 'roles',
  initialState: { roles: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchRoles.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchRoles.fulfilled, (state, action) => {
        state.loading = false
        state.roles = action.payload
      })
      .addCase(fetchRoles.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export default rolesSlice.reducer
