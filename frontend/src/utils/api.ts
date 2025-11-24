import { apiGetStations } from '../api/stations'
import client from '../api/client'
import { apiSearchTrains } from '../api/trains'

export async function getStations(params: { q?: string; grouped?: boolean }) {
  return apiGetStations(params)
}

export async function getAuthSession() {
  try {
    const res = await client.get('/api/auth/session')
    return res.data
  } catch (e) {
    return { isLoggedIn: false, username: null }
  }
}

export async function searchTrains(params: any) {
  return apiSearchTrains(params)
}
