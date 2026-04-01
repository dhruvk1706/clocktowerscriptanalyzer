import { useState, useEffect } from 'react'

const ROLES_URL = 'https://raw.githubusercontent.com/bra1n/townsquare/main/src/roles.json'

// Only show Trouble Brewing characters
const VALID_TEAMS = ['townsfolk', 'outsider', 'minion', 'demon']

export function useRoles() {
  const [roles, setRoles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchRoles() {
      try {
        const res = await fetch(ROLES_URL)
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        // Filter: only Trouble Brewing edition, non-traveler teams
        const tbRoles = data.filter(
          (r) => r.edition === 'tb' && VALID_TEAMS.includes(r.team)
        )
        setRoles(tbRoles)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchRoles()
  }, [])

  return { roles, loading, error }
}
