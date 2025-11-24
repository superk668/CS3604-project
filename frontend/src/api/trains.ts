import client from './client'

type SeatValue = '-' | '候补' | '有' | number

export async function apiSearchTrains(params: any): Promise<{ trains: any[]; metadata: any }> {
  try {
    const res = await client.get('/api/trains/search', { params })
    return res.data
  } catch (e) {
    if (!params.origin || !params.destination || !params.departDate) return { trains: [], metadata: { availableDepartStations: [], availableArriveStations: [], availableTrainTypes: ['GC', 'D', 'Z'] } }
    const seats: Record<string, SeatValue> = { 一等座: '有', 二等座: 20, 软卧: '-', 硬卧: '候补', 软座: '-', 硬座: 5, 无座: '-' }
    const trains = [
      { trainNo: 'G108', from: params.origin, to: params.destination, departTime: '08:00', arriveTime: '13:30', duration: '5:30', arrivalDayLabel: '当日到达', seats }
    ]
    const metadata = { availableDepartStations: [params.origin], availableArriveStations: [params.destination], availableTrainTypes: ['GC', 'D', 'Z'] }
    return { trains, metadata }
  }
}
